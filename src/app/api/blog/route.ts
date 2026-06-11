import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import slugify from "slugify";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const skip = (page - 1) * limit;

  const [blogs, total] = await Promise.all([
    prisma.blog.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.blog.count({ where: { published: true } }),
  ]);

  return NextResponse.json({ blogs, total, page, limit });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const slug = slugify(body.title, { lower: true, strict: true });

  const blog = await prisma.blog.create({
    data: {
      title: body.title,
      slug,
      content: body.content,
      excerpt: body.excerpt,
      thumbnail: body.thumbnail,
      metaTitle: body.metaTitle,
      metaDescription: body.metaDescription,
      published: body.published || false,
      publishedAt: body.published ? new Date() : null,
    },
  });

  return NextResponse.json(blog);
}
