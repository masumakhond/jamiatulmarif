import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const fatwa = await prisma.fatwa.findUnique({ where: { slug: params.slug } });
  if (!fatwa) return {};
  return {
    title: fatwa.metaTitle || fatwa.question.substring(0, 60),
    description: fatwa.metaDescription || fatwa.question,
  };
}

export async function generateStaticParams() {
  const fatwas = await prisma.fatwa.findMany({ where: { published: true } });
  return fatwas.map((f) => ({ slug: f.slug }));
}

export default async function FatwaPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const fatwa = await prisma.fatwa.findUnique({
    where: { slug: params.slug },
    include: { tags: { include: { tag: true } } },
  });

  if (!fatwa || !fatwa.published) notFound();

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="flex flex-wrap gap-2 mb-4">
          {fatwa.tags.map((t, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full"
            >
              {t.tag.name}
            </span>
          ))}
        </div>

        <div className="bg-green-50 border-l-4 border-green-600 p-5 rounded mb-8">
          <p className="font-semibold text-gray-800 text-lg">{fatwa.question}</p>
        </div>

        <div
          className="prose max-w-none text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: fatwa.answer }}
        />
      </main>
      <Footer />
    </>
  );
}