import { z } from "zod";

export const reorderItemsSchema = z.object({
  type: z.enum(["project", "skill", "certificate"]),
  items: z.array(
    z.object({
      id: z.string().min(1),
      order: z.number().int().min(0),
    })
  ),
});
