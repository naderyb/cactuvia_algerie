export type Campaign = {
  id: number;
  gammeId: number | null;
  produitIds: number[]; // non vide = promotion sur ces produits seulement
  pourcentage: number;
  debut: Date | null;
  fin: Date;
  banniere: boolean;
};
export type PromoFields = {
  id: number;
  prix: number;
  gammeId: number;
  promoPrix: number | null;
  promoDebut: Date | null;
  promoFin: Date | null;
};

/** Une promotion vise soit des produits précis, soit une gamme, soit toute la boutique. */
const concerns = (c: Campaign, p: PromoFields) =>
  c.produitIds.length > 0
    ? c.produitIds.includes(p.id)
    : c.gammeId === null || c.gammeId === p.gammeId;

/**
 * Prix réellement facturé à l’instant `now`. Candidats : la promo propre au produit, et les promotions
 * en cours (produits choisis, gamme ou boutique). Le client obtient toujours le prix le plus bas ; sans promo, le prix normal.
 */
export function effectivePrice(
  p: PromoFields,
  campaigns: Campaign[] = [],
  now = new Date(),
): { prix: number; ancien?: number; fin?: Date } {
  const offers: { prix: number; fin: Date }[] = [];
  if (
    p.promoPrix != null &&
    p.promoPrix < p.prix &&
    p.promoFin != null &&
    p.promoFin > now &&
    (!p.promoDebut || p.promoDebut <= now)
  )
    offers.push({ prix: p.promoPrix, fin: p.promoFin });
  for (const c of campaigns)
    if (concerns(c, p) && c.fin > now && (!c.debut || c.debut <= now))
      offers.push({
        prix: Math.round((p.prix * (100 - c.pourcentage)) / 100),
        fin: c.fin,
      });
  const best = offers
    .filter((o) => o.prix < p.prix)
    .sort((a, b) => a.prix - b.prix)[0];
  return best
    ? { prix: best.prix, ancien: p.prix, fin: best.fin }
    : { prix: p.prix };
}

/** Les champs date-heure de l’admin sont saisis à l’heure d’Alger (UTC+1, sans heure d’été). */
export const toAlgiersInput = (d: Date | null) =>
  d ? new Date(d.getTime() + 3_600_000).toISOString().slice(0, 16) : "";

/** `""` → null ; date valide → Date ; saisie incorrecte → undefined. */
export function fromAlgiersInput(value: string): Date | null | undefined {
  if (!value) return null;
  const d = new Date(`${value}:00+01:00`);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

export const statusOf = (
  c: { actif: boolean; debut: Date | null; fin: Date },
  now = new Date(),
) =>
  !c.actif
    ? "Désactivée"
    : c.fin <= now
      ? "Terminée"
      : c.debut && c.debut > now
        ? "Programmée"
        : "En cours";
