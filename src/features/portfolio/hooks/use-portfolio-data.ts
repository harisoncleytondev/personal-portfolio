import { useQuery } from "@tanstack/react-query";
import type { PortfolioData } from "@/shared/types/portfolio";

export const PORTFOLIO_QUERY_KEY = ["query-loading-infos"] as const;

export function usePortfolioData(initialData?: PortfolioData) {
  return useQuery<PortfolioData>({
    queryKey: PORTFOLIO_QUERY_KEY,
    initialData,
    queryFn: async () => {
      const res = await fetch("/api/loading");
      if (!res.ok) {
        const body = await res.json().catch(() => ({ message: "Failed to load data." }));
        throw new Error(body.message || "Failed to load data.");
      }
      return res.json();
    },
  });
}
