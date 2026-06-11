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
  const blog = await prisma.blog.findUnique({ where: { slug: params.slug } });
  if (!blog) return {};
  return {
    title: blog.metaTitle || blog.title,
    description: blog.metaDescription || blog.excerpt || "",
  };
}

export async function generateStaticParams() {
  const blogs = await prisma.blog.findMany({ where: { published: true } });
  return blogs.map((b) => ({ slug: b.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const blog = await prisma.blog.findUnique({ where: { slug: params.slug } });
  if (!blog || !blog.published) notFound();

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-12">
        {blog.thumbnail && (
          <img
            src={blog.thumbnail}
            alt={blog.title}
            className="w-full h-64 object-cover rounded-lg mb-8"
          />
        )}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{blog.title}</h1>
        <p className="text-sm text-gray-400 mb-8">
          {blog.publishedAt
            ? new Date(blog.publishedAt).toLocaleDateString("bn-BD")
            : ""}
        </p>
        <div
          className="prose max-w-none text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </main>
      <Footer />
    </>
  );
}