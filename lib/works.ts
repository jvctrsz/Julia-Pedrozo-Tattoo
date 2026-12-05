import { prisma } from "@/lib/prisma";
import { WorkGalleryItem, WorkType, WORK_TYPE_CONFIG } from "@/src/types/work";

export async function getGalleryItems(
  type: WorkType,
): Promise<WorkGalleryItem[]> {
  const images = await prisma.image.findMany({
    where: { type: WORK_TYPE_CONFIG[type].databaseValue },
    orderBy: { createdAt: "desc" },
    take: 100,
    select: { id: true, url: true, title: true, category: true },
  });

  return images.map((image) => ({
    id: image.id,
    image: image.url,
    ...(image.title ? { title: image.title } : {}),
    ...(image.category ? { category: image.category } : {}),
  }));
}
