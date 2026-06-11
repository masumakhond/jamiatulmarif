"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const links = [
  { href: "/admin", label: "ড্যাশবোর্ড" },
  { href: "/admin/blog", label: "ব্লগ" },
  { href: "/admin/fatwa", label: "ফতুয়া" },
  { href: "/admin/tags", label: "ট্যাগ" },
  { href: "/admin/gallery/photos", label: "ফটো গ্যালারি" },
  { href: "/admin/gallery/videos", label: "ভিডিও গ্যালারি" },
  { href: "/admin/students", label: "স্টুডেন্ট" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-green-800 text-white flex flex-col">
      <div className="p-6 border-b border-green-700">
        <h2 className="font-bold text-lg">জামিয়াতুল মারিফ</h2>
        <p className="text-green-300 text-sm">Admin Panel</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`block px-4 py-2 rounded text-sm transition ${
              pathname === link.href
                ? "bg-green-600 text-white"
                : "text-green-100 hover:bg-green-700"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-green-700">
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="w-full text-sm text-green-300 hover:text-white py-2"
        >
          লগআউট
        </button>
      </div>
    </aside>
  );
}