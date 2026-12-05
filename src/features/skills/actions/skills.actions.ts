"use server";

import { revalidateTag } from "next/cache";
import { verifyServerAuth } from "@/infra/auth/jwt";
import { createSkillSchema, updateSkillSchema } from "@/features/skills/schemas/skill.schema";
import { PORTFOLIO_CACHE_TAG } from "@/features/portfolio/services/portfolio.service";
import {
  createSkillService,
  deleteSkillService,
  updateSkillService,
} from "@/features/skills/services/skill.service";
import type { ActionResult } from "@/shared/types/action-result";

export async function createSkill(data: {
  name: string;
  description: string;
  image: string;
}): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  const parsed = createSkillSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: "name, description e image são obrigatórios",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  await createSkillService(parsed.data);
  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}

export async function updateSkill(
  id: string,
  data: { name?: string; description?: string; image?: string }
): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  const parsed = updateSkillSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: "Dados inválidos",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const result = await updateSkillService(id, parsed.data);
  if (!result.found) {
    return { success: false, error: "Habilidade não encontrada." };
  }

  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}

export async function deleteSkill(id: string): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  if (!id) {
    return { success: false, error: "ID é obrigatório" };
  }

  const result = await deleteSkillService(id);
  if (!result.found) {
    return { success: false, error: "Habilidade não encontrada." };
  }

  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}
