import { prisma } from "@/infra/db/prisma";
import { storageProvider } from "@/infra/storage/minio";
import type { CreateSkillDTO, UpdateSkillDTO } from "@/features/skills/schemas/skill.schema";

const MAX_STORAGE_KEY_LENGTH = 200;
const MIN_BASE64_LENGTH = 100;

export async function createSkillService(input: CreateSkillDTO): Promise<void> {
  const [filename, maxOrder] = await Promise.all([
    storageProvider.uploadBase64(input.image, "skill"),
    prisma.skills.aggregate({ _max: { order: true } }),
  ]);

  await prisma.skills.create({
    data: {
      name: input.name,
      description: input.description,
      image: filename,
      order: (maxOrder._max.order ?? -1) + 1,
    },
  });
}

export async function updateSkillService(
  id: string,
  input: UpdateSkillDTO
): Promise<{ found: boolean }> {
  const existing = await prisma.skills.findUnique({
    where: { id },
    select: { image: true },
  });
  if (!existing) return { found: false };

  let image = existing.image;

  if (input.image && input.image.length > MIN_BASE64_LENGTH) {
    if (existing.image && existing.image.length < MAX_STORAGE_KEY_LENGTH) {
      await storageProvider.deleteFile(existing.image).catch(() => {});
    }
    image = await storageProvider.uploadBase64(input.image, "skill");
  }

  await prisma.skills.update({
    where: { id },
    data: {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      image,
    },
  });

  return { found: true };
}

export async function deleteSkillService(id: string): Promise<{ found: boolean }> {
  const skill = await prisma.skills.findUnique({
    where: { id },
    select: { image: true },
  });
  if (!skill) return { found: false };

  if (skill.image && skill.image.length < MAX_STORAGE_KEY_LENGTH) {
    await storageProvider.deleteFile(skill.image).catch(() => {});
  }

  await prisma.skills.delete({ where: { id } });
  return { found: true };
}
