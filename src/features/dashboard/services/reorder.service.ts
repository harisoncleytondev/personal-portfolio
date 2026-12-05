import { prisma } from "@/infra/db/prisma";
import type { ReorderEntityType, ReorderItemDTO } from "@/shared/types/portfolio";

export async function reorderItemsService(
  items: ReorderItemDTO[],
  type: ReorderEntityType
): Promise<void> {
  await Promise.all(
    items.map((item) => {
      switch (type) {
        case "project":
          return prisma.project.update({
            where: { id: item.id },
            data: { order: item.order },
          });
        case "skill":
          return prisma.skills.update({
            where: { id: item.id },
            data: { order: item.order },
          });
        case "certificate":
          return prisma.certificates.update({
            where: { id: item.id },
            data: { order: item.order },
          });
      }
    })
  );
}
