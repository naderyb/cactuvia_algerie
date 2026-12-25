import type { MetadataRoute } from "next";
import { ALLOW_INDEXING } from "@/data/config";

export default function robots(): MetadataRoute.Robots {
  const site =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cactuvia.com.dz";
  if (!ALLOW_INDEXING)
    return { rules: { userAgent: "*", disallow: ["/commande", "/admin"] } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/commande"] },
    sitemap: `${site}/sitemap.xml`,
  };
}
