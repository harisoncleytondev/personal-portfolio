import { PortfolioClient } from "@/components/portfolio/portfolio-client";
import { getPortfolioData } from "@/services/portfolio.service";
import type { PortfolioData } from "@/types/portfolio";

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
