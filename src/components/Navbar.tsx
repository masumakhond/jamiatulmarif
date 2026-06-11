"use client";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "হোম" },
  { href: "/blog", label: "ব্লগ" },
  { href: "/fatwa", label: "ফতুয়া" },
  { href: "/gallery/photos", label: "ফটো গ্যালারি" },
  { href: "/gallery/videos", label: "ভিডিও গ্যালারি" },
  { href: "/students", label: "শিক্ষার্থী" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-green-800 text-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-xl">
          জামিয়াতুল মারিফ
        </Link>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <ul className="hidden md:flex gap-6 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-green-200 transition">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <ul className="md:hidden px-4 pb-4 space-y-2 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block py-2 hover:text-green-200"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}