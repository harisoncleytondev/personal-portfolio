"use server";

import { revalidateTag } from "next/cache";
import { verifyServerAuth } from "@/lib/auth/jwt";
import { reorderItemsSchema } from "@/lib/validations/reorder";
import { PORTFOLIO_CACHE_TAG } from "@/services/portfolio.service";
import { reorderItemsService } from "@/services/reorder.service";
import type { ActionResult } from "@/types/action-result";
import type { ReorderEntityType, ReorderItemDTO } from "@/types/portfolio";

export async function reorderItems(
  items: ReorderItemDTO[],
  type: ReorderEntityType
): Promise<ActionResult> {
  if (!(await verifyServerAuth())) {
    return { success: false, error: "Não autorizado." };
  }

  const parsed = reorderItemsSchema.safeParse({ items, type });
  if (!parsed.success) {
    return { success: false, error: "Tipo ou itens inválidos." };
  }

  await reorderItemsService(parsed.data.items, parsed.data.type);
  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return { success: true };
}
