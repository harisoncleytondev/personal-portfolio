import { PortfolioClient } from "@/features/portfolio/components/portfolio-client";
import { getPortfolioData } from "@/features/portfolio/services/portfolio.service";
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

  return <PortfolioClient initialData={initialData} />;
}
