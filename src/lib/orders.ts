import "server-only";
import { randomBytes } from "node:crypto";
import { and, count, eq, gt, gte, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { CGV_VERSION } from "@/data/config";
import { db } from "@/db";
import { wilayas } from "@/data/wilayas";
import { deliveryRates, orderItems, orders, products } from "@/db/schema";
import { activeCampaigns } from "@/lib/campaigns";
import type { Receipt } from "@/lib/receipt";
import { effectivePrice } from "@/lib/promo";

const text = (max: number) => z.string().trim().max(max);

export const orderSchema = z
  .object({
    key: z.string().regex(/^[0-9a-f]{32}$/),
    nom: text(100).min(3),
    tel: z
      .string()
      .transform((v) => v.replace(/\s/g, ""))
      .pipe(z.string().regex(/^0[567]\d{8}$/)),
    wilaya: z.number().int().min(1).max(69),
    commune: text(100).min(1),
    mode: z.enum(["domicile", "bureau"]),
    adresse: text(200),
    note: text(300),
    cgv: z.literal(true),
    consent: z.literal(true),
    expectedTotal: z.number().int().positive(),
    items: z
      .array(
        z.object({ slug: text(150), qty: z.number().int().min(1).max(20) }),
      )
      .min(1)
      .max(30),
  })
  .refine((o) => o.mode === "bureau" || o.adresse.length >= 6);

export type OrderInput = z.input<typeof orderSchema>;
export type OrderResult =
  | { ok: true; reference: string; receipt: Receipt }
  | {
      ok: false;
      error: string;
      lines?: { slug: string; prix: number; stock: number }[];
    };

class Refusal extends Error {}

const byKey = async (key: string) =>
  (
    await db
      .select({ reference: orders.reference })
      .from(orders)
      .where(eq(orders.idempotencyKey, key))
  )[0];

async function receiptOf(reference: string): Promise<Receipt> {
  const [o] = await db
    .select()
    .from(orders)
    .where(eq(orders.reference, reference));
  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, o!.id));
  return {
    reference,
    createdAt: o!.createdAt.toISOString(),
    nom: o!.nom,
    tel: o!.tel,
    wilaya: wilayas[o!.wilaya - 1] ?? "",
    commune: o!.commune,
    adresse: o!.adresse,
    mode: o!.mode,
    note: o!.note,
    items: items.map(({ nom, contenance, prix, qty }) => ({
      nom,
      contenance,
      prix,
      qty,
    })),
    sousTotal: o!.sousTotal,
    frais: o!.frais,
    total: o!.total,
  };
}

const placed = async (reference: string): Promise<OrderResult> => ({
  ok: true,
  reference,
  receipt: await receiptOf(reference),
});

/** Le navigateur n’est jamais cru : prix, frais et stock viennent de la base. */
export async function createOrder(input: unknown): Promise<OrderResult> {
  const parsed = orderSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: "Vérifiez les informations saisies." };
  const o = parsed.data;

  const done = await byKey(o.key);
  if (done) return placed(done.reference); // double clic ou renvoi

  const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
  const [recent] = await db
    .select({ n: count() })
    .from(orders)
    .where(and(eq(orders.tel, o.tel), gt(orders.createdAt, hourAgo)));
  if (recent!.n >= 3)
    return {
      ok: false,
      error: "Trop de commandes avec ce numéro. Réessayez plus tard.",
    };

  try {
    const reference = await db.transaction(async (tx) => {
      const [rate] = await tx
        .select()
        .from(deliveryRates)
        .where(eq(deliveryRates.wilaya, o.wilaya));
      const frais = rate?.[o.mode];
      if (frais == null)
        throw new Refusal(
          "Ce mode de livraison n’est pas disponible dans votre wilaya.",
        );

      const campaigns = await activeCampaigns(tx);
      const lines: Omit<typeof orderItems.$inferInsert, "orderId">[] = [];
      // Ordre fixe : deux commandes simultanées ne se bloquent pas mutuellement.
      for (const item of [...o.items].sort((a, b) =>
        a.slug.localeCompare(b.slug),
      )) {
        // Décrément et vérification du stock en une seule requête.
        const [p] = await tx
          .update(products)
          .set({ stock: sql`${products.stock} - ${item.qty}` })
          .where(
            and(
              eq(products.slug, item.slug),
              eq(products.publie, true),
              gte(products.stock, item.qty),
            ),
          )
          .returning();
        if (!p)
          throw new Refusal(
            "Un produit n’est plus disponible dans la quantité demandée.",
          );
        lines.push({
          productId: p.id,
          nom: p.nom,
          contenance: p.specs.Contenance ?? "",
          prix: effectivePrice(p, campaigns).prix,
          qty: item.qty,
        });
      }

      const sousTotal = lines.reduce((n, l) => n + l.prix * l.qty, 0);
      const total = sousTotal + frais;
      if (total !== o.expectedTotal)
        throw new Refusal(
          "Les prix ont changé. Vérifiez le nouveau total avant de confirmer.",
        );

      const reference = `CV-${randomBytes(4).toString("hex").toUpperCase()}`;
      const [order] = await tx
        .insert(orders)
        .values({
          reference,
          idempotencyKey: o.key,
          nom: o.nom,
          tel: o.tel,
          wilaya: o.wilaya,
          commune: o.commune,
          adresse: o.mode === "domicile" ? o.adresse : "",
          mode: o.mode,
          note: o.note,
          sousTotal,
          frais,
          total,
          cgvVersion: CGV_VERSION,
        })
        .returning({ id: orders.id });
      await tx
        .insert(orderItems)
        .values(lines.map((l) => ({ ...l, orderId: order!.id })));
      return reference;
    });
    return placed(reference);
  } catch (error) {
    if (error instanceof Refusal) {
      const lines = await db
        .select({
          slug: products.slug,
          prix: products.prix,
          stock: products.stock,
        })
        .from(products)
        .where(
          and(
            inArray(
              products.slug,
              o.items.map((i) => i.slug),
            ),
            eq(products.publie, true),
          ),
        );
      return { ok: false, error: error.message, lines };
    }
    const again = await byKey(o.key); // même commande envoyée deux fois en même temps
    if (again) return placed(again.reference);
    console.error(error);
    return {
      ok: false,
      error: "La commande n’a pas pu être enregistrée. Réessayez.",
    };
  }
}
