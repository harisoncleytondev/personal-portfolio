"use server";

import { revalidateTag } from "next/cache";
import { verifyServerAuth } from "@/infra/auth/jwt";
import { saveSettingsSchema } from "@/features/settings/schemas/settings.schema";
import { PORTFOLIO_CACHE_TAG } from "@/features/portfolio/services/portfolio.service";
import {
  saveSettingsService,
  toggleMaintenanceService,
} from "@/features/settings/services/settings.service";
import type { ActionResult } from "@/shared/types/action-result";

export async function saveSettings(
  data: Record<string, unknown>
): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  const parsed = saveSettingsSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: "Dados inválidos",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  await saveSettingsService(parsed.data);
  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}

export async function toggleMaintenance(value: boolean): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  await toggleMaintenanceService(value);
  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}
