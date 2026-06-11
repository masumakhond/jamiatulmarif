"use client";
import { useEffect, useState } from "react";

interface Tag {
  id: string;
  name: string;
  slug: string;
}

export default function AdminTagsPage() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [newTag, setNewTag] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    const res = await fetch("/api/tags");
    const data = await res.json();
    setTags(data);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTag.trim()) return;
    setLoading(true);

    await fetch("/api/tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newTag }),
    });

    setNewTag("");
    setLoading(false);
    fetchTags();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">ট্যাগ ম্যানেজমেন্ট</h1>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <form onSubmit={handleAdd} className="flex gap-3">
          <input
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            placeholder="নতুন ট্যাগের নাম (যেমন: নামাজ, তাহারাত, যাকাত)"
            className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            যোগ করুন
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-wrap gap-3">
          {tags.map((tag) => (
            <span
              key={tag.id}
              className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium"
            >
              {tag.name}
            </span>
          ))}
          {tags.length === 0 && (
            <p className="text-gray-400 text-sm">কোনো ট্যাগ নেই</p>
          )}
        </div>
      </div>
    </div>
  );
}