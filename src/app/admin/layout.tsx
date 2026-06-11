import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "জামিয়াতুল মারিফ",
    template: "%s | জামিয়াতুল মারিফ",
  },
  description: "জামিয়াতুল মারিফ - ইসলামি শিক্ষা প্রতিষ্ঠান",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}