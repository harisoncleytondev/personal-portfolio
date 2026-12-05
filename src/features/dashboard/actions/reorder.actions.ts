"use server";

import { revalidateTag } from "next/cache";
import { verifyServerAuth } from "@/infra/auth/jwt";
import { reorderItemsSchema } from "@/features/dashboard/schemas/reorder.schema";
import { PORTFOLIO_CACHE_TAG } from "@/features/portfolio/services/portfolio.service";
import { reorderItemsService } from "@/features/dashboard/services/reorder.service";
import type { ActionResult } from "@/shared/types/action-result";
import type { ReorderEntityType, ReorderItemDTO } from "@/shared/types/portfolio";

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
