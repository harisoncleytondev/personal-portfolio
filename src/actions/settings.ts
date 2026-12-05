"use server";

import { revalidateTag } from "next/cache";
import { verifyServerAuth } from "@/lib/auth/jwt";
import { saveSettingsSchema } from "@/lib/validations/settings";
import { PORTFOLIO_CACHE_TAG } from "@/services/portfolio.service";
import {
  saveSettingsService,
  toggleMaintenanceService,
} from "@/services/settings.service";
import type { ActionResult } from "@/types/action-result";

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
