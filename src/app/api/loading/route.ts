import { NextResponse } from "next/server";
import { getPortfolioData } from "@/features/portfolio/services/portfolio.service";

export async function GET() {
  try {
    const data = await getPortfolioData();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    console.error("Failed to load portfolio data:", error);
    return NextResponse.json(
      { message: "Erro ao acessar banco de dados." },
      { status: 500 }
    );
  }
}
