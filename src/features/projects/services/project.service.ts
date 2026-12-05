import { prisma } from "@/infra/db/prisma";
import { storageProvider } from "@/infra/storage/minio";
import type { CreateProjectDTO, UpdateProjectDTO } from "@/features/projects/schemas/project.schema";

const MAX_STORAGE_KEY_LENGTH = 200;
const MIN_BASE64_LENGTH = 100;

export async function createProjectService(input: CreateProjectDTO): Promise<void> {
  const { image: imageBase64, ...projectData } = input;
  const [image, maxOrder] = await Promise.all([
    imageBase64 ? storageProvider.uploadBase64(imageBase64, "project") : Promise.resolve(""),
    prisma.project.aggregate({ _max: { order: true } }),
  ]);

  await prisma.project.create({
    data: {
      ...projectData,
      image,
      order: (maxOrder._max.order ?? -1) + 1,
    },
  });
}

export async function updateProjectService(
  id: string,
  input: UpdateProjectDTO
): Promise<{ found: boolean }> {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { image: true },
  });
  if (!existing) return { found: false };

  const { image: imageBase64, ...projectData } = input;
  let image = existing.image;

  if (imageBase64 && imageBase64.length > MIN_BASE64_LENGTH) {
    if (existing.image && existing.image.length < MAX_STORAGE_KEY_LENGTH) {
      await storageProvider.deleteFile(existing.image).catch(() => {});
    }
    image = await storageProvider.uploadBase64(imageBase64, "project");
  }

  await prisma.project.update({
    where: { id },
    data: { ...projectData, image },
  });

  return { found: true };
}

export async function deleteProjectService(id: string): Promise<{ found: boolean }> {
  const project = await prisma.project.findUnique({
    where: { id },
    select: { image: true },
  });
  if (!project) return { found: false };

  if (project.image && project.image.length < MAX_STORAGE_KEY_LENGTH) {
    await storageProvider.deleteFile(project.image).catch(() => {});
  }

  await prisma.project.delete({ where: { id } });
  return { found: true };
}
