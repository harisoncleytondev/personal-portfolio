import { z } from "zod";

export const createSkillSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  description: z.string().min(1, "Descrição é obrigatória"),
  image: z.string().min(1, "Imagem é obrigatória"),
});

export const updateSkillSchema = createSkillSchema.partial();

export type CreateSkillDTO = z.infer<typeof createSkillSchema>;
export type UpdateSkillDTO = z.infer<typeof updateSkillSchema>;
