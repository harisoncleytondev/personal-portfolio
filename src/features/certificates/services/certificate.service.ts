import { prisma } from "@/infra/db/prisma";
import type { CreateCertificateDTO, UpdateCertificateDTO } from "@/features/certificates/schemas/certificate.schema";

export async function createCertificateService(input: CreateCertificateDTO): Promise<void> {
  await prisma.certificates.create({ data: input });
}

export async function updateCertificateService(
  id: string,
  input: UpdateCertificateDTO
): Promise<{ found: boolean }> {
  const existing = await prisma.certificates.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!existing) return { found: false };

  await prisma.certificates.update({
    where: { id },
    data: input,
  });

  return { found: true };
}

export async function deleteCertificateService(id: string): Promise<void> {
  await prisma.certificates.delete({ where: { id } });
}
