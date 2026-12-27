import "server-only";
import { eq } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { gammes, products, siteBanner } from "@/db/schema";
import { activeCampaigns } from "@/lib/campaigns";

const day = (d: Date) =>
  d.toLocaleDateString("fr-FR", {
    timeZone: "Africa/Algiers",
    day: "numeric",
    month: "long",
  });

/**
 * La bannière à afficher maintenant, ou null.
 * 1. La bannière écrite à la main (page Bannière), si elle est active.
 * 2. Sinon, une annonce automatique pour la promotion en cours qui a « Annoncer » coché (la plus forte remise).
 */
export const getBanner = cache(async () => {
  const [b] = await db.select().from(siteBanner).where(eq(siteBanner.id, 1));
  const now = new Date();
  if (
    b &&
    b.actif &&
    b.texte &&
    !(b.debut && b.debut > now) &&
    !(b.fin && b.fin <= now)
  )
    return { texte: b.texte, lien: b.lien };

  const promo = (await activeCampaigns())
    .filter((c) => c.banniere)
    .sort((a, b) => b.pourcentage - a.pourcentage)[0];
  if (!promo) return null;
  if (promo.produitIds.length > 0) {
    // Un seul produit : on le nomme et on renvoie vers sa fiche ; plusieurs : « une sélection de produits ».
    const [one] =
      promo.produitIds.length === 1
        ? await db
            .select()
            .from(products)
            .where(eq(products.id, promo.produitIds[0]!))
        : [];
    return {
      texte: `-${promo.pourcentage} % sur ${one ? one.nom : "une sélection de produits"} jusqu’au ${day(promo.fin)}`,
      lien: one ? `/produits/${one.slug}` : "/boutique",
    };
  }
  const [g] = promo.gammeId
    ? await db.select().from(gammes).where(eq(gammes.id, promo.gammeId))
    : [];
  return {
    texte: `-${promo.pourcentage} % sur ${g ? g.titre : "toute la boutique"} jusqu’au ${day(promo.fin)}`,
    lien: g ? `/boutique/${g.slug}` : "/boutique",
  };
});
