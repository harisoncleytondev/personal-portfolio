import { unstable_cache } from "next/cache";
import { prisma } from "@/infra/db/prisma";
import { storageProvider } from "@/infra/storage/minio";
import type { SaveSettingsDTO } from "@/features/settings/schemas/settings.schema";

const MAIN_SETTINGS_ID = "main";
const MIN_BASE64_LENGTH = 100;
const MAX_STORAGE_KEY_LENGTH = 200;

export interface SeoSettingsData {
  siteTitle: string;
  siteDescription: string;
  siteUrl: string;
  keywords: string[];
  authorName: string;
  ogTitle: string;
  ogDescription: string;
  ogImageUrl: string | null;
  twitterHandle: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  googleVerification: string;
  github: string;
  linkedin: string;
  instagram: string;
  updatedAt: Date;
}

const DEFAULT_SEO_SETTINGS: SeoSettingsData = {
  siteTitle: "Harison | Desenvolvedor",
  siteDescription:
    "Harison é um desenvolvedor focado em criar soluções modernas, eficientes e bem estruturadas. Conheça seus projetos, experiências e formas de contato.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://harisoncleyton.tech",
  keywords: [],
  authorName: "Harison Cleyton",
  ogTitle: "Harison | Desenvolvedor",
  ogDescription:
    "Portfólio profissional de Harison. Projetos, experiências e contato.",
  ogImageUrl: null,
  twitterHandle: "",
  robotsIndex: true,
  robotsFollow: true,
  googleVerification: "",
  github: "https://github.com/harisoncleytondev",
  linkedin: "",
  instagram: "",
  updatedAt: new Date(),
};

export async function saveSettingsService(input: SaveSettingsDTO): Promise<void> {
  const payload: SaveSettingsDTO = { ...input };

  if (payload.cv && payload.cv.length > MIN_BASE64_LENGTH) {
    payload.cv = await storageProvider.uploadBase64(payload.cv, "cv");
  }

  if (payload.ogImage && payload.ogImage.length > MIN_BASE64_LENGTH) {
    payload.ogImage = await storageProvider.uploadBase64(payload.ogImage, "og");
  }

  await prisma.settings.upsert({
    where: { id: MAIN_SETTINGS_ID },
    update: payload,
    create: { id: MAIN_SETTINGS_ID, ...payload },
  });
}

export async function toggleMaintenanceService(value: boolean): Promise<void> {
  await prisma.settings.upsert({
    where: { id: MAIN_SETTINGS_ID },
    update: { maintenance: value },
    create: { id: MAIN_SETTINGS_ID, maintenance: value },
  });
}

export async function getCvSettingsService() {
  return prisma.settings.findUnique({
    where: { id: MAIN_SETTINGS_ID },
    select: { cv: true },
  });
}

async function fetchSeoSettingsUncached(): Promise<SeoSettingsData> {
  if (!process.env.DATABASE_URL) {
    return DEFAULT_SEO_SETTINGS;
  }

  try {
    const settings = await prisma.settings.findUnique({
      where: { id: MAIN_SETTINGS_ID },
      select: {
        siteTitle: true,
        siteDescription: true,
        siteUrl: true,
        keywords: true,
        authorName: true,
        ogTitle: true,
        ogDescription: true,
        ogImage: true,
        twitterHandle: true,
        robotsIndex: true,
        robotsFollow: true,
        googleVerification: true,
        github: true,
        linkedin: true,
        instagram: true,
        updatedAt: true,
      },
    });

    if (!settings) return DEFAULT_SEO_SETTINGS;

    let ogImageUrl: string | null = null;
    if (settings.ogImage && settings.ogImage.length < MAX_STORAGE_KEY_LENGTH) {
      ogImageUrl = await storageProvider
        .getPresignedUrl(settings.ogImage)
        .catch(() => null);
    }

    return {
      siteTitle: settings.siteTitle || DEFAULT_SEO_SETTINGS.siteTitle,
      siteDescription: settings.siteDescription || DEFAULT_SEO_SETTINGS.siteDescription,
      siteUrl: settings.siteUrl || DEFAULT_SEO_SETTINGS.siteUrl,
      keywords: settings.keywords,
      authorName: settings.authorName || DEFAULT_SEO_SETTINGS.authorName,
      ogTitle: settings.ogTitle || settings.siteTitle || DEFAULT_SEO_SETTINGS.ogTitle,
      ogDescription:
        settings.ogDescription ||
        settings.siteDescription ||
        DEFAULT_SEO_SETTINGS.ogDescription,
      ogImageUrl,
      twitterHandle: settings.twitterHandle,
      robotsIndex: settings.robotsIndex,
      robotsFollow: settings.robotsFollow,
      googleVerification: settings.googleVerification,
      github: settings.github,
      linkedin: settings.linkedin,
      instagram: settings.instagram,
      updatedAt: settings.updatedAt,
    };
  } catch {
    return DEFAULT_SEO_SETTINGS;
  }
}

export const getSeoSettingsService = unstable_cache(
  fetchSeoSettingsUncached,
  ["seo-settings"],
  {
    tags: ["loading-infos"],
    revalidate: 300,
  }
);
