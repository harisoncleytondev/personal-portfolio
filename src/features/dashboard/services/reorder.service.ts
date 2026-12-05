import { prisma } from "@/infra/db/prisma";
import type { ReorderEntityType, ReorderItemDTO } from "@/shared/types/portfolio";

export async function reorderItemsService(
  items: ReorderItemDTO[],
  type: ReorderEntityType
): Promise<void> {
  if (items.length === 0) return;

  switch (type) {
    case "project":
      await prisma.$transaction(
        items.map((item) =>
          prisma.project.update({
            where: { id: item.id },
            data: { order: item.order },
            select: { id: true },
          })
        )
      );
      return;
    case "skill":
      await prisma.$transaction(
        items.map((item) =>
          prisma.skills.update({
            where: { id: item.id },
            data: { order: item.order },
            select: { id: true },
          })
        )
      );
      return;
    case "certificate":
      await prisma.$transaction(
        items.map((item) =>
          prisma.certificates.update({
            where: { id: item.id },
            data: { order: item.order },
            select: { id: true },
          })
        )
      );
      return;
  }
}
