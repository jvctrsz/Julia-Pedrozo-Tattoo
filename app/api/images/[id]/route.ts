import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { cloudinary } from "@/lib/cloudinary";
import { isAuthenticated, isSameOrigin } from "@/lib/auth";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "Origem não permitida" }, { status: 403 });
  }

  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const { id } = await params;

  const image = await prisma.image.findUnique({ where: { id } });

  if (!image) {
    return NextResponse.json(
      { error: "Imagem não encontrada" },
      { status: 404 },
    );
  }

  await prisma.image.delete({ where: { id } });
  revalidatePath("/portfolio");
  revalidatePath("/disponiveis");

  try {
    await cloudinary.uploader.destroy(image.publicId);
  } catch (error) {
    console.error(`Falha ao apagar ${image.publicId} no Cloudinary`, error);
  }

  return NextResponse.json({ ok: true });
}
