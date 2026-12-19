import type { MetadataRoute } from "next";
import { gammes } from "@/data/brand";
import { allProducts } from "@/lib/products";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cactuvia.com.dz";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/boutique", ...Object.keys(gammes).map((g) => `/boutique/${g}`), ...allProducts().map((p) => `/produits/${p.slug}`)].map((path) => ({
    url: `${SITE}${path}`,
  }));
}
