import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const className = searchParams.get("class");
  const department = searchParams.get("department");
  const search = searchParams.get("search");

  const students = await prisma.student.findMany({
    where: {
      ...(className && { class: className }),
      ...(department && { department }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { studentId: { contains: search, mode: "insensitive" } },
        ],
      }),
    },
    orderBy: { name: "asc" },
  });

  return NextResponse.json(students);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const student = await prisma.student.create({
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