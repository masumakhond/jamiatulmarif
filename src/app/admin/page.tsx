import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const [recentBlogs, recentFatwas] = await Promise.all([
    prisma.blog.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
    }),
    prisma.fatwa.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
      include: { tags: { include: { tag: true } } },
    }),
  ]);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-green-800 text-white py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">জামিয়াতুল মারিফ</h1>
          <p className="text-green-200 text-lg mb-8">
            ইসলামি শিক্ষা ও দ্বীনি তালিমের একটি বিশ্বস্ত প্রতিষ্ঠান
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/blog" className="bg-white text-green-800 px-6 py-3 rounded font-medium hover:bg-green-100">
              ব্লগ পড়ুন
            </Link>
            <Link href="/fatwa" className="border border-white text-white px-6 py-3 rounded font-medium hover:bg-green-700">
              ফতুয়া দেখুন
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Blogs */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">সাম্প্রতিক ব্লগ</h2>
          <Link href="/blog" className="text-green-600 hover:underline text-sm">সব দেখুন →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentBlogs.map((blog) => (
            <Link key={blog.id} href={`/blog/${blog.slug}`} className="bg-white rounded-lg shadow hover:shadow-md transition overflow-hidden">
              {blog.thumbnail && (
                <img src={blog.thumbnail} alt={blog.title} className="w-full h-48 object-cover" />
              )}
              <div className="p-4">
                <h3 className="font-medium text-gray-800 mb-2">{blog.title}</h3>
                {blog.excerpt && <p className="text-sm text-gray-500 line-clamp-2">{blog.excerpt}</p>}
              </div>
            </Link>
          ))}
          {recentBlogs.length === 0 && (
            <p className="text-gray-400 col-span-3">কোনো পোস্ট নেই</p>
          )}
        </div>
      </section>

      {/* Recent Fatwas */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">সাম্প্রতিক ফতুয়া</h2>
            <Link href="/fatwa" className="text-green-600 hover:underline text-sm">সব দেখুন →</Link>
          </div>
          <div className="space-y-4">
            {recentFatwas.map((fatwa) => (
              <Link key={fatwa.id} href={`/fatwa/${fatwa.slug}`} className="block bg-white rounded-lg shadow p-5 hover:shadow-md transition">
                <div className="flex flex-wrap gap-2 mb-2">
                  {fatwa.tags.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                      {t.tag.name}
                    </span>
                  ))}
                </div>
                <h3 className="font-medium text-gray-800">{fatwa.question}</h3>
              </Link>
            ))}
            {recentFatwas.length === 0 && (
              <p className="text-gray-400">কোনো ফতুয়া নেই</p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}