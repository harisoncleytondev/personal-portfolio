import { z } from "zod";

export const saveSettingsSchema = z.object({
  email: z.string().email("E-mail inválido").optional(),
  phone: z.string().optional(),
  instagram: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  cv: z.string().optional(),
  maintenance: z.boolean().optional(),
});

export type SaveSettingsDTO = z.infer<typeof saveSettingsSchema>;
