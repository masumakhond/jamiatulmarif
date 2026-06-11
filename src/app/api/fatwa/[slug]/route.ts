import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const fatwa = await prisma.fatwa.findUnique({
    where: { slug: params.slug },
    include: { tags: { include: { tag: true } } },
  });

  if (!fatwa) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(fatwa);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const body = await req.json();

  await prisma.fatwaTag.deleteMany({ where: { fatwaId: body.id } });

  const fatwa = await prisma.fatwa.update({
    where: { slug: params.slug },
    data: {
      question: body.question,
      answer: body.answer,
      metaTitle: body.metaTitle,
      metaDescription: body.metaDescription,
      published: body.published,
      publishedAt: body.published ? new Date() : null,
      tags: {
        create: body.tags?.map((tagId: string) => ({
          tag: { connect: { id: tagId } },
        })),
      },
    },
    include: { tags: { include: { tag: true } } },
  });

  return NextResponse.json(fatwa);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  await prisma.fatwa.delete({ where: { slug: params.slug } });
  return NextResponse.json({ success: true });
}