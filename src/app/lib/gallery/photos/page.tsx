import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ফটো গ্যালারি",
  description: "জামিয়াতুল মারিফের ফটো গ্যালারি",
};

export default async function PhotoGalleryPage() {
  const albums = await prisma.photoAlbum.findMany({
    include: { photos: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">ফটো গ্যালারি</h1>
        <div className="space-y-12">
          {albums.map((album) => (
            <div key={album.id}>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">{album.title}</h2>
                {album.albumDate && (
                  <span className="text-sm text-gray-400">
                    {new Date(album.albumDate).toLocaleDateString("bn-BD")}
                  </span>
                )}
              </div>
              {album.description && (
                <p className="text-gray-500 text-sm mb-4">{album.description}</p>
              )}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {album.photos.map((photo) => (
                  
                    key={photo.id}
                    href={photo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption || album.title}
                      className="w-full h-40 object-cover rounded-lg hover:opacity-90 transition cursor-pointer"
                    />
                  </a>
                ))}
              </div>
            </div>
          ))}
          {albums.length === 0 && (
            <p className="text-gray-400">কোনো ছবি নেই</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}