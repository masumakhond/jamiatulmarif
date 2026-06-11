import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import slugify from "slugify";

export async function GET() {
  const tags = await prisma.tag.findMany({
    orderBy: { name: "asc" },
  });
  return NextResponse.json(tags);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const slug = slugify(body.name, { lower: true, strict: true });

  const tag = await prisma.tag.create({
    data: { name: body.name, slug },
  });

  return NextResponse.json(tag);
}