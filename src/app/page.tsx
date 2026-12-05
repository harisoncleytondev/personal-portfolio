import { PortfolioClient } from "@/features/portfolio/components/portfolio-client";
import { getPortfolioData } from "@/features/portfolio/services/portfolio.service";
import { getSeoSettingsService } from "@/features/settings/services/settings.service";
import type { PortfolioData } from "@/shared/types/portfolio";

export const revalidate = 300;

export default async function HomePage() {
  let initialData: PortfolioData | undefined;

  if (process.env.DATABASE_URL) {
    try {
      initialData = await getPortfolioData();
    } catch {
      initialData = undefined;
    }
  }

  const seo = await getSeoSettingsService();
  const baseUrl = seo.siteUrl.replace(/\/$/, "");
  const sameAs = [seo.github, seo.linkedin, seo.instagram].filter(
    (link) => Boolean(link) && link.startsWith("http")
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: seo.siteTitle,
        url: baseUrl,
        description: seo.siteDescription,
        inLanguage: "pt-BR",
      },
      {
        "@type": "Person",
        name: seo.authorName,
        url: baseUrl,
        jobTitle: "Desenvolvedor Backend",
        sameAs,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioClient initialData={initialData} />
    </>
  );
}
