import { asc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DeleteButton from "@/components/admin/DeleteButton";
import ProductForm from "@/components/admin/ProductForm";
import { db } from "@/db";
import { gammes, products } from "@/db/schema";
import { requireUser } from "@/lib/session";
import { deleteProduct, saveProduct } from "../actions";

export const metadata: Metadata = { title: "Modifier le produit" };

export default async function EditProduct({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) notFound();

  const [product] = await db.select().from(products).where(eq(products.id, id));
  if (!product) notFound();
  const list = await db
    .select({ id: gammes.id, titre: gammes.titre })
    .from(gammes)
    .orderBy(asc(gammes.ordre));

  return (
    <>
      <h1 className="text-4xl font-thin">{product.nom}</h1>
      <ProductForm
        action={saveProduct.bind(null, id)}
        gammes={list}
        product={product}
      />
      {user.role === "admin" && (
        <div className="mt-16 border-t border-violet/15 pt-8">
          <DeleteButton action={deleteProduct.bind(null, id)} />
        </div>
      )}
    </>
  );
}
