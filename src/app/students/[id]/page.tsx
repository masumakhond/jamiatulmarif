import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const student = await prisma.student.findUnique({ where: { id: params.id } });
  if (!student) return {};
  return { title: student.name };
}

export default async function StudentProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const student = await prisma.student.findUnique({ where: { id: params.id } });
  if (!student) notFound();

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow p-8 text-center">
          {student.photo ? (
            <img
              src={student.photo}
              alt={student.name}
              className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 text-4xl font-bold">
                {student.name.charAt(0)}
              </span>
            </div>
          )}
          <h1 className="text-2xl font-bold text-gray-800">{student.name}</h1>
          <p className="text-gray-500 mt-1">{student.class} — {student.department}</p>

          <div className="mt-6 grid grid-cols-2 gap-4 text-left">
            <div className="bg-gray-50 rounded p-3">
              <p className="text-xs text-gray-400">স্টুডেন্ট আইডি</p>
              <p className="font-medium text-gray-800">{student.studentId}</p>
            </div>
            <div className="bg-gray-50 rounded p-3">
              <p className="text-xs text-gray-400">ভর্তির বছর</p>
              <p className="font-medium text-gray-800">{student.joiningYear}</p>
            </div>
          </div>

          {student.bio && (
            <div className="mt-6 text-left">
              <p className="text-sm text-gray-600 leading-relaxed">{student.bio}</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}