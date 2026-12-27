"use server";
import { eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { gammes, products, promotionProducts, promotions } from "@/db/schema";
import { fromAlgiersInput } from "@/lib/promo";
import { requireUser } from "@/lib/session";

export type PromoState = { error?: string };

export async function savePromotion(
  id: number | null,
  _: PromoState,
  form: FormData,
): Promise<PromoState> {
  await requireUser();
  const nom = String(form.get("nom") ?? "").trim();
  const scope = String(form.get("scope") ?? "boutique");
  const pourcentage = Number(form.get("pourcentage"));
  const debut = fromAlgiersInput(String(form.get("debut") ?? ""));
  const fin = fromAlgiersInput(String(form.get("fin") ?? ""));

  if (!nom || nom.length > 80)
    return { error: "Nom : entre 1 et 80 caractères." };
  if (!Number.isInteger(pourcentage) || pourcentage < 1 || pourcentage > 90)
    return { error: "Remise : un entier entre 1 et 90 %." };
  if (debut === undefined || fin === undefined)
    return { error: "Dates invalides." };
  if (!fin) return { error: "Indiquez la date de fin." };
  if (debut && fin <= debut)
    return { error: "La fin doit être après le début." };
  if (!id && fin <= new Date())
    return { error: "La date de fin est déjà passée." };

  let gammeId: number | null = null;
  let produitIds: number[] = [];
  if (scope === "gamme") {
    gammeId = Number(form.get("gammeId"));
    const [g] = Number.isInteger(gammeId)
      ? await db
          .select({ id: gammes.id })
          .from(gammes)
          .where(eq(gammes.id, gammeId))
      : [];
    if (!g) return { error: "Choisissez une gamme." };
  } else if (scope === "produits") {
    produitIds = [...new Set(form.getAll("produits").map(Number))].filter(
      (n) => Number.isInteger(n) && n > 0,
    );
    if (produitIds.length === 0)
      return { error: "Cochez au moins un produit." };
    const found = await db
      .select({ id: products.id })
      .from(products)
      .where(inArray(products.id, produitIds));
    if (found.length !== produitIds.length)
      return { error: "Un produit sélectionné n’existe plus." };
  } else if (scope !== "boutique") {
    return { error: "Choisissez à quoi s’applique la promotion." };
  }

  const values = {
    nom,
    gammeId,
    pourcentage,
    debut,
    fin,
    actif: form.get("actif") === "on",
    banniere: form.get("banniere") === "on",
  };
  await db.transaction(async (tx) => {
    let promoId = id;
    if (id)
      await tx.update(promotions).set(values).where(eq(promotions.id, id));
    else
      [{ id: promoId }] = (await tx
        .insert(promotions)
        .values(values)
        .returning({ id: promotions.id })) as { id: number }[];
    await tx
      .delete(promotionProducts)
      .where(eq(promotionProducts.promotionId, promoId!));
    if (produitIds.length)
      await tx
        .insert(promotionProducts)
        .values(
          produitIds.map((productId) => ({ promotionId: promoId!, productId })),
        );
  });

  revalidatePath("/", "layout");
  redirect("/admin/promotions");
}

export async function deletePromotion(id: number) {
  await requireUser("admin");
  await db.delete(promotions).where(eq(promotions.id, id));
  revalidatePath("/", "layout");
  redirect("/admin/promotions");
}
