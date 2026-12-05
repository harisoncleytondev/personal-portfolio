import { prisma } from "@/infra/db/prisma";
import { storageProvider } from "@/infra/storage/minio";
import type { SaveSettingsDTO } from "@/features/settings/schemas/settings.schema";

const MAIN_SETTINGS_ID = "main";
const MIN_BASE64_LENGTH = 100;

export async function saveSettingsService(input: SaveSettingsDTO): Promise<void> {
  const payload: SaveSettingsDTO = { ...input };

  if (payload.cv && payload.cv.length > MIN_BASE64_LENGTH) {
    payload.cv = await storageProvider.uploadBase64(payload.cv, "cv");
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
