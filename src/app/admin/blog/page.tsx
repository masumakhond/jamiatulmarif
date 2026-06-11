"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Blog {
  id: string;
  title: string;
  slug: string;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
}

export default function AdminBlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await fetch("/api/blog?limit=100");
    const data = await res.json();
    setBlogs(data.blogs || []);
    setLoading(false);
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("মুছে ফেলবেন?")) return;
    await fetch(`/api/blog/${slug}`, { method: "DELETE" });
    fetchBlogs();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">ব্লগ পোস্ট</h1>
        <Link
          href="/admin/blog/new"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + নতুন পোস্ট
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-500">লোড হচ্ছে...</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">শিরোনাম</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">স্ট্যাটাস</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">তারিখ</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {blogs.map((blog) => (
                <tr key={blog.id}>
                  <td className="px-6 py-4 text-sm text-gray-800">{blog.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${blog.published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                      {blog.published ? "প্রকাশিত" : "ড্রাফট"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(blog.createdAt).toLocaleDateString("bn-BD")}
                  </td>
                  <td className="px-6 py-4 text-sm space-x-3">
                    <Link href={`/admin/blog/${blog.slug}`} className="text-blue-600 hover:underline">সম্পাদনা</Link>
                    <button onClick={() => handleDelete(blog.slug)} className="text-red-500 hover:underline">মুছুন</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {blogs.length === 0 && (
            <p className="text-center text-gray-500 py-8">কোনো পোস্ট নেই</p>
          )}
        </div>
      )}
    </div>
  );
}