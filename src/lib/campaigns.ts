import "server-only";
import { and, eq, gt, inArray, isNull, lte, or } from "drizzle-orm";
import { db } from "@/db";
import { promotionProducts, promotions } from "@/db/schema";
import type { Campaign } from "@/lib/promo";

/** Promotions en cours à cet instant (produits choisis, gamme ou boutique). Accepte `db` ou une transaction. */
export async function activeCampaigns(
  conn: Pick<typeof db, "select"> = db,
): Promise<Campaign[]> {
  const now = new Date();
  const rows = await conn
    .select({
      id: promotions.id,
      gammeId: promotions.gammeId,
      pourcentage: promotions.pourcentage,
      debut: promotions.debut,
      fin: promotions.fin,
      banniere: promotions.banniere,
    })
    .from(promotions)
    .where(
      and(
        eq(promotions.actif, true),
        gt(promotions.fin, now),
        or(isNull(promotions.debut), lte(promotions.debut, now)),
      ),
    );
  if (!rows.length) return [];
  const links = await conn
    .select()
    .from(promotionProducts)
    .where(
      inArray(
        promotionProducts.promotionId,
        rows.map((r) => r.id),
      ),
    );
  return rows.map((r) => ({
    ...r,
    produitIds: links
      .filter((l) => l.promotionId === r.id)
      .map((l) => l.productId),
  }));
}
