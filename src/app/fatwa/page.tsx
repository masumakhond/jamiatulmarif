import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ফতুয়া",
  description: "জামিয়াতুল মারিফের ফতুয়া সমূহ",
};

export default async function FatwaPage({
  searchParams,
}: {
  searchParams: { tag?: string };
}) {
  const tag = searchParams.tag;

  const [fatwas, tags] = await Promise.all([
    prisma.fatwa.findMany({
      where: {
        published: true,
        ...(tag && { tags: { some: { tag: { slug: tag } } } }),
      },
      include: { tags: { include: { tag: true } } },
      orderBy: { publishedAt: "desc" },
    }),
    prisma.tag.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">ফতুয়া</h1>

        {/* Tag Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href="/fatwa"
            className={`px-4 py-1.5 rounded-full text-sm border transition ${
              !tag
                ? "bg-green-600 text-white border-green-600"
                : "text-gray-600 border-gray-300 hover:border-green-500"
            }`}
          >
            সব
          </Link>
          {tags.map((t) => (
            <Link
              key={t.id}
              href={`/fatwa?tag=${t.slug}`}
              className={`px-4 py-1.5 rounded-full text-sm border transition ${
                tag === t.slug
                  ? "bg-green-600 text-white border-green-600"
                  : "text-gray-600 border-gray-300 hover:border-green-500"
              }`}
            >
              {t.name}
            </Link>
          ))}
        </div>

        {/* Fatwa List */}
        <div className="space-y-4">
          {fatwas.map((fatwa) => (
            <Link
              key={fatwa.id}
              href={`/fatwa/${fatwa.slug}`}
              className="block bg-white rounded-lg shadow p-5 hover:shadow-md transition"
            >
              <div className="flex flex-wrap gap-2 mb-2">
                {fatwa.tags.map((t, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full"
                  >
                    {t.tag.name}
                  </span>
                ))}
              </div>
              <h2 className="font-medium text-gray-800">{fatwa.question}</h2>
            </Link>
          ))}
          {fatwas.length === 0 && (
            <p className="text-gray-400">কোনো ফতুয়া নেই</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}