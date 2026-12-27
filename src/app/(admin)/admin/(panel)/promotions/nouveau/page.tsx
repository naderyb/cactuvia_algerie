import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import PromotionForm from "@/components/admin/PromotionForm";
import { db } from "@/db";
import { gammes, products } from "@/db/schema";
import { requireUser } from "@/lib/session";
import { savePromotion } from "../actions";

export const metadata: Metadata = { title: "Nouvelle promotion" };

export default async function NewPromotion() {
  await requireUser();
  const [list, items] = await Promise.all([
    db
      .select({ id: gammes.id, titre: gammes.titre })
      .from(gammes)
      .orderBy(asc(gammes.ordre)),
    db
      .select({ id: products.id, nom: products.nom, gammeId: products.gammeId })
      .from(products)
      .orderBy(asc(products.nom)),
  ]);
  return (
    <>
      <h1 className="text-5xl font-thin">Nouvelle promotion</h1>
      <PromotionForm
        action={savePromotion.bind(null, null)}
        gammes={list}
        products={items}
      />
    </>
  );
}
