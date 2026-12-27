import "server-only";
import { asc, eq } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import {
  gammes,
  products,
  type Badges,
  type Images,
  type Picture,
} from "@/db/schema";
import type { Line } from "@/lib/cart";
import { activeCampaigns } from "@/lib/campaigns";
import { effectivePrice } from "@/lib/promo";

export type Product = {
  slug: string;
  gamme: string;
  nom: string;
  description: string;
  actifs: { nom: string; texte: string }[];
  bienfaits: string[];
  utilisations: string;
  application: string;
  ingredients: string;
  precautions: string[];
  conservation: string;
  specs: Record<string, string>;
  badges: Badges;
  images: Images;
  enSelection: boolean;
  prix: number; // prix actuel (promo comprise)
  ancienPrix?: number; // prix normal, seulement pendant une promotion
  promoFin?: string; // ISO
  stock: number;
};

export type Gamme = {
  slug: string;
  title: string;
  body: string[];
  image?: Picture;
};

export const allGammes = cache(async (): Promise<Gamme[]> => {
  const rows = await db.select().from(gammes).orderBy(asc(gammes.ordre));
  return rows.map((g) => ({
    slug: g.slug,
    title: g.titre,
    body: g.paragraphes,
    image: g.image ? { src: g.image, w: 800, h: 1000 } : undefined,
  }));
});

export const allProducts = cache(async (): Promise<Product[]> => {
  const campaigns = await activeCampaigns();
  const rows = await db
    .select({ p: products, gamme: gammes.slug })
    .from(products)
    .innerJoin(gammes, eq(products.gammeId, gammes.id))
    .where(eq(products.publie, true))
    .orderBy(asc(products.id));
  // Les colonnes internes (id, dates) ne sortent pas d’ici.
  return rows.map(
    ({
      p: {
        id,
        gammeId,
        publie,
        createdAt,
        updatedAt,
        promoPrix,
        promoDebut,
        promoFin,
        ...p
      },
      gamme,
    }) => {
      const e = effectivePrice(
        { id, prix: p.prix, gammeId, promoPrix, promoDebut, promoFin },
        campaigns,
      );
      return {
        ...p,
        prix: e.prix,
        ancienPrix: e.ancien,
        promoFin: e.fin?.toISOString(),
        gamme,
      };
    },
  );
});

export const byGamme = async (g: string) =>
  (await allProducts()).filter((p) => p.gamme === g);
export const bySlug = async (slug: string) =>
  (await allProducts()).find((p) => p.slug === slug);

export const img = (p: Pick<Product, "images">, kind: keyof Images) =>
  p.images[kind]?.src ?? "/brand/mono.svg";

/** The tiny, serialisable shape that may cross into client components. */
export const toLine = (p: Product): Line => ({
  slug: p.slug,
  nom: p.nom,
  prix: p.prix,
  contenance: p.specs.Contenance ?? "",
  stock: p.stock,
  image: img(p, "card"),
});
