import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const blog = await prisma.blog.findUnique({
    where: { slug: params.slug },
  });

  if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(blog);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const body = await req.json();

  const blog = await prisma.blog.update({
    where: { slug: params.slug },
    data: {
      title: body.title,
      content: body.content,
      excerpt: body.excerpt,
      thumbnail: body.thumbnail,
      metaTitle: body.metaTitle,
      metaDescription: body.metaDescription,
      published: body.published,
      publishedAt: body.published ? new Date() : null,
    },
  });

  return NextResponse.json(blog);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  await prisma.blog.delete({ where: { slug: params.slug } });
  return NextResponse.json({ success: true });
}
