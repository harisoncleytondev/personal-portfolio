import type { MetadataRoute } from "next";
import { getSeoSettingsService } from "@/features/settings/services/settings.service";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const seo = await getSeoSettingsService();

  return {
    rules: [
      {
        userAgent: "*",
        allow: seo.robotsIndex ? "/" : undefined,
        disallow: seo.robotsIndex ? ["/dashboard", "/login", "/api/"] : "/",
      },
    ],
    sitemap: `${seo.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
