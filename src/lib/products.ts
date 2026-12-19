import "server-only";
import data from "@/data/products.json";
import type { GammeId } from "@/data/brand";
import type { Line } from "@/lib/cart";

// Mock data source. When the DB lands (see README → Base de données), only this file changes:
// the rest of the app consumes these functions, never the JSON directly.

type Size = [number, number];

export type Product = {
  slug: string;
  gamme: GammeId;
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
  badges: {
    peau: string;
    origine: string;
    enceinte: string;
    perturbateurs: string;
  };
  images: { card: Size; bg: Size; cut?: Size };
  prix: number; // MOCK - not in the brand book
  stock: number; // MOCK
};

const products = data as unknown as Product[];

export const allProducts = () => products;
export const byGamme = (g: GammeId) => products.filter((p) => p.gamme === g);
export const bySlug = (slug: string) => products.find((p) => p.slug === slug);

// Products shown in the home "rituel" stage: the ones with a cut-out, one or two per gamme.
const RITUAL = [
  "creme-jour-anti-age",
  "serum-visage-anti-age",
  "masque-capillaire-reparateur",
  "shampoing-extrait-ortie",
  "gommage-2en1-gel-de-cactus",
  "masque-eclaircissant",
  "creme-solaire",
  "lotion-nettoyante",
] as const;
export const ritualProducts = () => RITUAL.map((s) => bySlug(s)!);

export const img = (p: Pick<Product, "slug">, kind: "card" | "bg" | "cut") =>
  `/images/products/${p.slug}/${kind}.webp`;

/** The tiny, serialisable shape that may cross into client components. */
export const toLine = (p: Product): Line => ({
  slug: p.slug,
  nom: p.nom,
  prix: p.prix,
  contenance: p.specs.Contenance ?? "",
  stock: p.stock,
});
