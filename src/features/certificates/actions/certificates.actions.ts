"use server";

import { revalidateTag } from "next/cache";
import { verifyServerAuth } from "@/infra/auth/jwt";
import {
  createCertificateSchema,
  updateCertificateSchema,
} from "@/features/certificates/schemas/certificate.schema";
import {
  createCertificateService,
  deleteCertificateService,
  updateCertificateService,
} from "@/features/certificates/services/certificate.service";
import { PORTFOLIO_CACHE_TAG } from "@/features/portfolio/services/portfolio.service";
import type { ActionResult } from "@/shared/types/action-result";

export async function createCertificate(
  data: Record<string, unknown>
): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  const parsed = createCertificateSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: "Dados inválidos",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  await createCertificateService(parsed.data);
  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}

export async function updateCertificate(
  id: string,
  data: Record<string, unknown>
): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  const parsed = updateCertificateSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: "Dados inválidos",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const result = await updateCertificateService(id, parsed.data);
  if (!result.found) {
    return { success: false, error: "Certificado não encontrado." };
  }

  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}

export async function deleteCertificate(id: string): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  if (!id) {
    return { success: false, error: "ID é obrigatório" };
  }

  await deleteCertificateService(id);
  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}
