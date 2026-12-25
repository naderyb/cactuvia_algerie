import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import ProductForm from "@/components/admin/ProductForm";
import { db } from "@/db";
import { gammes } from "@/db/schema";
import { requireUser } from "@/lib/session";
import { saveProduct } from "../actions";

export const metadata: Metadata = { title: "Nouveau produit" };

export default async function NewProduct() {
  await requireUser();
  const list = await db
    .select({ id: gammes.id, titre: gammes.titre })
    .from(gammes)
    .orderBy(asc(gammes.ordre));
  return (
    <>
      <h1 className="text-5xl font-thin">Nouveau produit</h1>
      <ProductForm action={saveProduct.bind(null, null)} gammes={list} />
    </>
  );
}
