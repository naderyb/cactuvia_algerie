import { asc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DeleteButton from "@/components/admin/DeleteButton";
import PromotionForm from "@/components/admin/PromotionForm";
import { db } from "@/db";
import { gammes, products, promotionProducts, promotions } from "@/db/schema";
import { requireUser } from "@/lib/session";
import { deletePromotion, savePromotion } from "../actions";

export const metadata: Metadata = { title: "Modifier la promotion" };

export default async function EditPromotion({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) notFound();
  const [promo] = await db
    .select()
    .from(promotions)
    .where(eq(promotions.id, id));
  if (!promo) notFound();
  const [list, items, links] = await Promise.all([
    db
      .select({ id: gammes.id, titre: gammes.titre })
      .from(gammes)
      .orderBy(asc(gammes.ordre)),
    db
      .select({ id: products.id, nom: products.nom, gammeId: products.gammeId })
      .from(products)
      .orderBy(asc(products.nom)),
    db
      .select()
      .from(promotionProducts)
      .where(eq(promotionProducts.promotionId, id)),
  ]);

  return (
    <>
      <h1 className="text-4xl font-thin">{promo.nom}</h1>
      <PromotionForm
        action={savePromotion.bind(null, id)}
        gammes={list}
        products={items}
        promo={promo}
        produitIds={links.map((l) => l.productId)}
      />
      {user.role === "admin" && (
        <div className="mt-16 border-t border-violet/15 pt-8">
          <DeleteButton
            action={deletePromotion.bind(null, id)}
            label="Supprimer cette promotion"
          />
        </div>
      )}
    </>
  );
}
