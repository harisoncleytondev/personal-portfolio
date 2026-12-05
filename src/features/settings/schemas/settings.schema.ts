import { z } from "zod";

export const saveSettingsSchema = z.object({
  email: z.string().email("E-mail inválido").optional(),
  phone: z.string().optional(),
  instagram: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  cv: z.string().optional(),
  maintenance: z.boolean().optional(),
  siteTitle: z.string().trim().min(1).max(120).optional(),
  siteDescription: z.string().trim().max(320).optional(),
  siteUrl: z.string().trim().url("URL do site inválida").optional(),
  keywords: z.array(z.string().trim()).optional(),
  authorName: z.string().trim().max(100).optional(),
  ogTitle: z.string().trim().max(120).optional(),
  ogDescription: z.string().trim().max(320).optional(),
  ogImage: z.string().optional(),
  twitterHandle: z.string().trim().max(60).optional(),
  robotsIndex: z.boolean().optional(),
  robotsFollow: z.boolean().optional(),
  googleVerification: z.string().trim().max(120).optional(),
});

export type SaveSettingsDTO = z.infer<typeof saveSettingsSchema>;
