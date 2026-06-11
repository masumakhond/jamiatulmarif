import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const album = await prisma.photoAlbum.findUnique({
    where: { id: params.id },
    include: { photos: true },
  });

  if (!album) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(album);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await prisma.photoAlbum.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}