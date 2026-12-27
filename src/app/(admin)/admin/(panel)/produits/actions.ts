"use server";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { products, type Images } from "@/db/schema";
import { parsePromo, productSchema } from "@/lib/product-form";
import { requireUser } from "@/lib/session";
import { saveImage } from "@/lib/uploads";

export type FormState = { error?: string };

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export async function saveProduct(
  id: number | null,
  _: FormState,
  form: FormData,
): Promise<FormState> {
  await requireUser();

  const parsed = productSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success)
    return { error: parsed.error.issues.map((i) => i.message).join(" ") };
  const { peau, origine, enceinte, perturbateurs, ...data } = parsed.data;

  const [current] = id
    ? await db.select().from(products).where(eq(products.id, id))
    : [];
  if (id && !current) return { error: "Ce produit n’existe plus." };

  const promo = parsePromo(form, data.prix);
  if ("error" in promo) return { error: promo.error };

  const slug = current?.slug ?? slugify(data.nom);
  if (!slug)
    return { error: "Nom : utilisez au moins une lettre ou un chiffre." };

  const publie = form.get("publie") === "on";
  const hasCard =
    current?.images.card || (form.get("card") as File | null)?.size;
  if (publie && !hasCard)
    return { error: "Ajoutez l’image de la carte avant de publier." };

  try {
    const images: Images = { ...current?.images };
    for (const kind of ["card", "bg", "cut"] as const) {
      const file = form.get(kind);
      if (file instanceof File && file.size > 0)
        images[kind] = await saveImage(file, `${slug}-${kind}`);
    }
    const values = {
      ...data,
      ...promo,
      slug,
      publie,
      enSelection: form.get("enSelection") === "on",
      badges: { peau, origine, enceinte, perturbateurs },
      images,
    };
    if (id) await db.update(products).set(values).where(eq(products.id, id));
    else await db.insert(products).values(values);
  } catch (error) {
    const cause = (error as { cause?: { code?: string } }).cause;
    if (cause?.code === "23505")
      return { error: "Un produit porte déjà ce nom." };
    console.error(error);
    return {
      error:
        error instanceof Error && !cause
          ? error.message
          : "Enregistrement impossible.",
    };
  }

  revalidatePath("/", "layout");
  redirect("/admin/produits");
}

export async function deleteProduct(id: number) {
  await requireUser("admin");
  await db.delete(products).where(eq(products.id, id));
  revalidatePath("/", "layout");
  redirect("/admin/produits");
}

export type OfferState = { error?: string; saved?: boolean };

/** Prix et stock depuis la liste : visibles tout de suite dans la boutique. */
export async function updateOffer(
  id: number,
  _: OfferState,
  form: FormData,
): Promise<OfferState> {
  await requireUser();
  const prix = productSchema.shape.prix.safeParse(form.get("prix"));
  const stock = productSchema.shape.stock.safeParse(form.get("stock"));
  if (!prix.success || !stock.success)
    return { error: "Prix : entier ≥ 1. Stock : entier ≥ 0." };
  await db
    .update(products)
    .set({ prix: prix.data, stock: stock.data })
    .where(eq(products.id, id));
  revalidatePath("/", "layout");
  revalidatePath("/admin/produits");
  return { saved: true };
}
