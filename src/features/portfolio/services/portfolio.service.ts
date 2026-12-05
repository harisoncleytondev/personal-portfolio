import { unstable_cache } from "next/cache";
import { prisma } from "@/infra/db/prisma";
import { storageProvider } from "@/infra/storage/minio";
import type { PortfolioData } from "@/shared/types/portfolio";

export const PORTFOLIO_CACHE_TAG = "loading-infos";
const PORTFOLIO_REVALIDATE_SECONDS = 300;
const MAX_STORAGE_KEY_LENGTH = 200;

async function resolvePresignedUrl(key: string | null | undefined): Promise<string | null> {
  if (!key || key.length >= MAX_STORAGE_KEY_LENGTH) return null;
  try {
    return await storageProvider.getPresignedUrl(key);
  } catch {
    return null;
  }
}

const MAIN_SETTINGS_ID = "main";
const MAX_LIST_ITEMS = 100;

async function fetchPortfolioDataUncached(): Promise<PortfolioData> {
  const [projects, skills, certificates, settings] = await Promise.all([
    prisma.project.findMany({
      orderBy: { order: "asc" },
      take: MAX_LIST_ITEMS,
    }),
    prisma.skills.findMany({
      orderBy: { order: "asc" },
      take: MAX_LIST_ITEMS,
    }),
    prisma.certificates.findMany({
      orderBy: { order: "asc" },
      take: MAX_LIST_ITEMS,
    }),
    prisma.settings.findUnique({
      where: { id: MAIN_SETTINGS_ID },
    }),
  ]);

  const [projectsWithUrls, skillsWithUrls, cvUrl, ogImageUrl] = await Promise.all([
    Promise.all(
      projects.map(async (project) => ({
        ...project,
        imageUrl: await resolvePresignedUrl(project.image),
      }))
    ),
    Promise.all(
      skills.map(async (skill) => ({
        ...skill,
        imageUrl: await resolvePresignedUrl(skill.image),
      }))
    ),
    resolvePresignedUrl(settings?.cv),
    resolvePresignedUrl(settings?.ogImage),
  ]);

  return {
    settings: settings ? { ...settings, cvUrl, ogImageUrl } : null,
    projects: projectsWithUrls,
    skills: skillsWithUrls,
    certificates,
  };
}

export const getPortfolioData = unstable_cache(
  fetchPortfolioDataUncached,
  ["portfolio-data"],
  {
    tags: [PORTFOLIO_CACHE_TAG],
    revalidate: PORTFOLIO_REVALIDATE_SECONDS,
  }
);
