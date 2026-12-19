import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cactuvia.com.dz";
  return { rules: { userAgent: "*", allow: "/", disallow: ["/commande"] }, sitemap: `${site}/sitemap.xml` };
}
