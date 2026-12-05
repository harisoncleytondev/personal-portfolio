import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório").max(120),
  email: z.string().trim().email("E-mail inválido"),
  message: z.string().trim().min(1, "Mensagem é obrigatória").max(5000),
});
