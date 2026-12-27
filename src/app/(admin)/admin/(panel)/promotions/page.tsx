import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/db";
import { gammes, products, promotionProducts, promotions } from "@/db/schema";
import { dateTime } from "@/lib/format";
import { statusOf } from "@/lib/promo";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Promotions" };

export default async function PromotionsPage() {
  await requireUser();
  const rows = await db
    .select({ p: promotions, gamme: gammes.titre })
    .from(promotions)
    .leftJoin(gammes, eq(promotions.gammeId, gammes.id))
    .orderBy(desc(promotions.fin));
  const links = await db
    .select({ promotionId: promotionProducts.promotionId, nom: products.nom })
    .from(promotionProducts)
    .innerJoin(products, eq(promotionProducts.productId, products.id));
  const scopeOf = (id: number, gamme: string | null) => {
    const names = links.filter((l) => l.promotionId === id).map((l) => l.nom);
    return names.length
      ? names.length <= 2
        ? names.join(", ")
        : `${names.length} produits`
      : (gamme ?? "Toute la boutique");
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="text-5xl font-thin">Promotions</h1>
        <Link
          href="/admin/promotions/nouveau"
          className="btn bg-violet text-creme"
        >
          Nouvelle promotion
        </Link>
      </div>
      <p className="mt-4 max-w-2xl text-violet/70">
        Remise en pourcentage sur toute la boutique, une gamme ou des produits
        choisis. Pour fixer le prix exact d’un seul produit, utilisez l’onglet
        Promotion de sa fiche.
      </p>
      {rows.length === 0 ? (
        <p className="mt-12 text-violet/70">Aucune promotion.</p>
      ) : (
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-3xl text-left text-sm">
            <thead>
              <tr className="eyebrow border-b-2 border-violet text-violet/70">
                <th className="py-3">Promotion</th>
                <th>S’applique à</th>
                <th>Remise</th>
                <th>Période</th>
                <th>État</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ p, gamme }) => {
                const etat = statusOf(p);
                return (
                  <tr key={p.id} className="border-b border-violet/10">
                    <td className="py-4">
                      <Link
                        href={`/admin/promotions/${p.id}`}
                        className="link-u font-sans tracking-[0.08em]"
                      >
                        {p.nom}
                      </Link>
                    </td>
                    <td>{scopeOf(p.id, gamme)}</td>
                    <td>-{p.pourcentage} %</td>
                    <td className="text-xs">
                      {p.debut ? `${dateTime(p.debut)} → ` : "Jusqu’au "}
                      {dateTime(p.fin)}
                    </td>
                    <td>
                      <span
                        className={
                          etat === "En cours"
                            ? "border-b-2 border-orange"
                            : "text-violet/70"
                        }
                      >
                        {etat}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
