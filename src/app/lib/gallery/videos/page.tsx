import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ভিডিও গ্যালারি",
  description: "জামিয়াতুল মারিফের ভিডিও গ্যালারি",
};

function getYouTubeId(url: string) {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default async function VideoGalleryPage() {
  const videos = await prisma.video.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">ভিডিও গ্যালারি</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => {
            const ytId = video.youtubeUrl ? getYouTubeId(video.youtubeUrl) : null;
            return (
              <div key={video.id} className="bg-white rounded-lg shadow overflow-hidden">
                {ytId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${ytId}`}
                    title={video.title}
                    className="w-full h-48"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400">ভিডিও নেই</span>
                  </div>
                )}
                <div className="p-4">
                  <h2 className="font-medium text-gray-800">{video.title}</h2>
                  {video.description && (
                    <p className="text-sm text-gray-500 mt-1">{video.description}</p>
                  )}
                </div>
              </div>
            );
          })}
          {videos.length === 0 && (
            <p className="text-gray-400 col-span-3">কোনো ভিডিও নেই</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}