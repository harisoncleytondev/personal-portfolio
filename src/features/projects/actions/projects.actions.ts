"use server";

import { revalidateTag } from "next/cache";
import { verifyServerAuth } from "@/infra/auth/jwt";
import {
  createProjectSchema,
  deleteProjectSchema,
  updateProjectSchema,
} from "@/features/projects/schemas/project.schema";
import { PORTFOLIO_CACHE_TAG } from "@/features/portfolio/services/portfolio.service";
import {
  createProjectService,
  deleteProjectService,
  updateProjectService,
} from "@/features/projects/services/project.service";
import type { ActionResult } from "@/shared/types/action-result";

export async function createProject(
  data: Record<string, unknown>
): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  const parsed = createProjectSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: "Dados inválidos",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  await createProjectService(parsed.data);
  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}

export async function updateProject(
  id: string,
  data: Record<string, unknown>
): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  const parsed = updateProjectSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: "Dados inválidos",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const result = await updateProjectService(id, parsed.data);
  if (!result.found) {
    return { success: false, error: "Projeto não encontrado." };
  }

  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}

export async function deleteProject(id: string): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  const parsed = deleteProjectSchema.safeParse({ id });
  if (!parsed.success) {
    return { success: false, error: "ID inválido" };
  }

  const result = await deleteProjectService(parsed.data.id);
  if (!result.found) {
    return { success: false, error: "Projeto não encontrado." };
  }

  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}
