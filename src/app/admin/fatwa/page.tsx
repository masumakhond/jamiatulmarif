"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Fatwa {
  id: string;
  question: string;
  slug: string;
  published: boolean;
  createdAt: string;
  tags: { tag: { name: string } }[];
}

export default function AdminFatwaPage() {
  const [fatwas, setFatwas] = useState<Fatwa[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFatwas();
  }, []);

  const fetchFatwas = async () => {
    const res = await fetch("/api/fatwa?limit=100");
    const data = await res.json();
    setFatwas(data.fatwas || []);
    setLoading(false);
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("মুছে ফেলবেন?")) return;
    await fetch(`/api/fatwa/${slug}`, { method: "DELETE" });
    fetchFatwas();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">ফতুয়া</h1>
        <Link
          href="/admin/fatwa/new"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + নতুন ফতুয়া
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-500">লোড হচ্ছে...</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">প্রশ্ন</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">ট্যাগ</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">স্ট্যাটাস</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {fatwas.map((fatwa) => (
                <tr key={fatwa.id}>
                  <td className="px-6 py-4 text-sm text-gray-800">
                    {fatwa.question.substring(0, 60)}...
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {fatwa.tags.map((t, i) => (
                        <span key={i} className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                          {t.tag.name}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${fatwa.published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                      {fatwa.published ? "প্রকাশিত" : "ড্রাফট"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm space-x-3">
                    <Link href={`/admin/fatwa/${fatwa.slug}`} className="text-blue-600 hover:underline">সম্পাদনা</Link>
                    <button onClick={() => handleDelete(fatwa.slug)} className="text-red-500 hover:underline">মুছুন</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {fatwas.length === 0 && (
            <p className="text-center text-gray-500 py-8">কোনো ফতুয়া নেই</p>
          )}
        </div>
      )}
    </div>
  );
}