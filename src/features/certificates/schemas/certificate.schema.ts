import { z } from "zod";

export const createCertificateSchema = z.object({
  order: z.coerce.number().int().default(0),
  title: z.string().min(1, "Título é obrigatório"),
  institution: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  issuedAt: z.coerce.date(),
  completed: z.boolean().default(true),
  languages: z.array(z.string()).default([]),
  credentialUrl: z.string().optional().nullable(),
});

export const updateCertificateSchema = createCertificateSchema.partial();

export type CreateCertificateDTO = z.infer<typeof createCertificateSchema>;
export type UpdateCertificateDTO = z.infer<typeof updateCertificateSchema>;
