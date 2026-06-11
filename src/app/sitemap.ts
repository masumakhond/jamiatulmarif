import { prisma } from "@/lib/prisma";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://jamiatulmarif.com";

  const blogs = await prisma.blog.findMany({ where: { published: true } });
  const fatwas = await prisma.fatwa.findMany({ where: { published: true } });

  const blogUrls = blogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: blog.updatedAt,
  }));

  const fatwaUrls = fatwas.map((fatwa) => ({
    url: `${baseUrl}/fatwa/${fatwa.slug}`,
    lastModified: fatwa.updatedAt,
  }));

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/blog`, lastModified: new Date() },
    { url: `${baseUrl}/fatwa`, lastModified: new Date() },
    { url: `${baseUrl}/gallery/photos`, lastModified: new Date() },
    { url: `${baseUrl}/gallery/videos`, lastModified: new Date() },
    { url: `${baseUrl}/students`, lastModified: new Date() },
    ...blogUrls,
    ...fatwaUrls,
  ];
}