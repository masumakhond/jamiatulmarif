import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "শিক্ষার্থী",
  description: "জামিয়াতুল মারিফের শিক্ষার্থী তালিকা",
};

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: { class?: string; department?: string };
}) {
  const students = await prisma.student.findMany({
    where: {
      ...(searchParams.class && { class: searchParams.class }),
      ...(searchParams.department && { department: searchParams.department }),
    },
    orderBy: { name: "asc" },
  });

  const [classes, departments] = await Promise.all([
    prisma.student.findMany({ distinct: ["class"], select: { class: true } }),
    prisma.student.findMany({ distinct: ["department"], select: { department: true } }),
  ]);

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">শিক্ষার্থী</h1>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div>
            <label className="text-sm text-gray-600 mr-2">ক্লাস:</label>
            <div className="inline-flex gap-2 flex-wrap">
              <Link
                href="/students"
                className={`px-3 py-1 rounded-full text-sm border transition ${
                  !searchParams.class
                    ? "bg-green-600 text-white border-green-600"
                    : "text-gray-600 border-gray-300 hover:border-green-500"
                }`}
              >
                সব
              </Link>
              {classes.map((c) => (
                <Link
                  key={c.class}
                  href={`/students?class=${c.class}`}
                  className={`px-3 py-1 rounded-full text-sm border transition ${
                    searchParams.class === c.class
                      ? "bg-green-600 text-white border-green-600"
                      : "text-gray-600 border-gray-300 hover:border-green-500"
                  }`}
                >
                  {c.class}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Student Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {students.map((student) => (
            <Link
              key={student.id}
              href={`/students/${student.id}`}
              className="bg-white rounded-lg shadow p-4 text-center hover:shadow-md transition"
            >
              {student.photo ? (
                <img
                  src={student.photo}
                  alt={student.name}
                  className="w-16 h-16 rounded-full object-cover mx-auto mb-3"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 text-xl font-bold">
                    {student.name.charAt(0)}
                  </span>
                </div>
              )}
              <h3 className="font-medium text-gray-800 text-sm">{student.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{student.class}</p>
              <p className="text-xs text-gray-400">{student.department}</p>
            </Link>
          ))}
          {students.length === 0 && (
            <p className="text-gray-400 col-span-5">কোনো শিক্ষার্থী নেই</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}