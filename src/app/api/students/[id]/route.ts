import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const student = await prisma.student.findUnique({
    where: { id: params.id },
  });

  if (!student)
    return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(student);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json();

  const student = await prisma.student.update({
    where: { id: params.id },
    data: {
      name: body.name,
      studentId: body.studentId,
      class: body.class,
      department: body.department,
      photo: body.photo,
      joiningYear: body.joiningYear,
      bio: body.bio,
    },
  });

  return NextResponse.json(student);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await prisma.student.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}