import type { MetadataRoute } from "next";
import { getSeoSettingsService } from "@/features/settings/services/settings.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const seo = await getSeoSettingsService();
  const baseUrl = seo.siteUrl.replace(/\/$/, "");

  return [
    {
      url: baseUrl,
      lastModified: seo.updatedAt,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
