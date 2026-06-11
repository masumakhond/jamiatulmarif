import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const videos = await prisma.video.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return NextResponse.json(videos);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const video = await prisma.video.create({
    data: {
      title: body.title,
      description: body.description,
      youtubeUrl: body.youtubeUrl,
      thumbnail: body.thumbnail,
      published: body.published || false,
      publishedAt: body.published ? new Date() : null,
    },
  });

  return NextResponse.json(video);
}