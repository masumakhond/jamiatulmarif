import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ব্লগ",
  description: "জামিয়াতুল মারিফের ব্লগ পোস্ট সমূহ",
};

export default async function BlogPage() {
  const blogs = await prisma.blog.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">ব্লগ</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              href={`/blog/${blog.slug}`}
              className="bg-white rounded-lg shadow hover:shadow-md transition overflow-hidden"
            >
              {blog.thumbnail && (
                <img
                  src={blog.thumbnail}
                  alt={blog.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-5">
                <h2 className="font-semibold text-gray-800 mb-2">{blog.title}</h2>
                {blog.excerpt && (
                  <p className="text-sm text-gray-500 line-clamp-3">{blog.excerpt}</p>
                )}
                <p className="text-xs text-gray-400 mt-3">
                  {blog.publishedAt
                    ? new Date(blog.publishedAt).toLocaleDateString("bn-BD")
                    : ""}
                </p>
              </div>
            </Link>
          ))}
          {blogs.length === 0 && (
            <p className="text-gray-400 col-span-3">কোনো পোস্ট নেই</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}