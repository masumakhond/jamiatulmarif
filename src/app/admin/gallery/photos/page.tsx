"use client";
import { useEffect, useState } from "react";

interface Album {
  id: string;
  title: string;
  description: string | null;
  albumDate: string | null;
  photos: { id: string; url: string }[];
}

export default function AdminPhotosPage() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    albumDate: "",
    photos: "",
  });

  useEffect(() => {
    fetchAlbums();
  }, []);

  const fetchAlbums = async () => {
    const res = await fetch("/api/gallery/photos");
    const data = await res.json();
    setAlbums(data);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const photos = form.photos
      .split("\n")
      .map((url) => url.trim())
      .filter(Boolean);

    await fetch("/api/gallery/photos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, photos }),
    });

    setForm({ title: "", description: "", albumDate: "", photos: "" });
    setShowForm(false);
    fetchAlbums();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("মুছে ফেলবেন?")) return;
    await fetch(`/api/gallery/photos/${id}`, { method: "DELETE" });
    fetchAlbums();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">ফটো গ্যালারি</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + নতুন অ্যালবাম
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">অ্যালবামের নাম *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">বিবরণ</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              rows={2}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">তারিখ</label>
            <input
              type="date"
              value={form.albumDate}
              onChange={(e) => setForm({ ...form, albumDate: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ছবির URL (প্রতিটা আলাদা লাইনে)
            </label>
            <textarea
              value={form.photos}
              onChange={(e) => setForm({ ...form, photos: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 font-mono text-sm"
              rows={5}
              placeholder="https://example.com/photo1.jpg&#10;https://example.com/photo2.jpg"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
            >
              সেভ করুন
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded hover:bg-gray-300"
            >
              বাতিল
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-gray-500">লোড হচ্ছে...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {albums.map((album) => (
            <div key={album.id} className="bg-white rounded-lg shadow overflow-hidden">
              {album.photos[0] && (
                <img
                  src={album.photos[0].url}
                  alt={album.title}
                  className="w-full h-40 object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="font-medium text-gray-800">{album.title}</h3>
                <p className="text-sm text-gray-500">{album.photos.length} টি ছবি</p>
                <button
                  onClick={() => handleDelete(album.id)}
                  className="mt-2 text-sm text-red-500 hover:underline"
                >
                  মুছুন
                </button>
              </div>
            </div>
          ))}
          {albums.length === 0 && (
            <p className="text-gray-500 col-span-3">কোনো অ্যালবাম নেই</p>
          )}
        </div>
      )}
    </div>
  );
}