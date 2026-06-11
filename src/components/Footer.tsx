export default function Footer() {
  return (
    <footer className="bg-green-900 text-green-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">জামিয়াতুল মারিফ</h3>
          <p className="text-sm leading-relaxed">
            ইসলামি শিক্ষা ও দ্বীনি তালিমের একটি বিশ্বস্ত প্রতিষ্ঠান।
          </p>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">দ্রুত লিংক</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/blog" className="hover:text-white">ব্লগ</a></li>
            <li><a href="/fatwa" className="hover:text-white">ফতুয়া</a></li>
            <li><a href="/gallery/photos" className="hover:text-white">ফটো গ্যালারি</a></li>
            <li><a href="/students" className="hover:text-white">শিক্ষার্থী</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">যোগাযোগ</h3>
          <p className="text-sm">ঠিকানা: আপনার ঠিকানা এখানে</p>
          <p className="text-sm mt-1">ফোন: ০১৮০০-০০০০০০</p>
          <p className="text-sm mt-1">ইমেইল: info@jamiatulmarif.com</p>
        </div>
      </div>
      <div className="border-t border-green-800 text-center py-4 text-sm">
        © {new Date().getFullYear()} জামিয়াতুল মারিফ। সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}