import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import slugify from "slugify";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const tag = searchParams.get("tag");
  const skip = (page - 1) * limit;

  const where = {
    published: true,
    ...(tag && {
      tags: { some: { tag: { slug: tag } } },
    }),
  };

  const [fatwas, total] = await Promise.all([
    prisma.fatwa.findMany({
      where,
      include: { tags: { include: { tag: true } } },
      orderBy: { publishedAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.fatwa.count({ where }),
  ]);

  return NextResponse.json({ fatwas, total, page, limit });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const slug = slugify(body.question.substring(0, 50), {
    lower: true,
    strict: true,
  });

  const fatwa = await prisma.fatwa.create({
    data: {
      question: body.question,
      slug,
      answer: body.answer,
      metaTitle: body.metaTitle,
      metaDescription: body.metaDescription,
      published: body.published || false,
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