import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const albums = await prisma.photoAlbum.findMany({
    include: { photos: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(albums);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const album = await prisma.photoAlbum.create({
    data: {
      title: body.title,
      description: body.description,
      albumDate: body.albumDate ? new Date(body.albumDate) : null,
      photos: {
        create: body.photos?.map((url: string) => ({ url })),
      },
    },
    include: { photos: true },
  });

  return NextResponse.json(album);
}