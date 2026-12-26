import type { MetadataRoute } from "next";
import { allGammes, allProducts } from "@/lib/products";

const SITE = process.env.NEXT_PUBLIC_SITE_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const gammes = await allGammes();
  const products = await allProducts();
  return [
    "",
    "/boutique",
    ...gammes.map((g) => `/boutique/${g.slug}`),
    ...products.map((p) => `/produits/${p.slug}`),
  ].map((path) => ({
    url: `${SITE}${path}`,
  }));
}
