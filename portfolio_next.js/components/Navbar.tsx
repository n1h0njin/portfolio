// components/Navbar.tsx

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="#top" className="text-xl font-bold tracking-tighter text-white hover:text-sky-400 transition-colors">
          PORTFOLIO
        </Link>
        <div className="flex items-center gap-6 md:gap-8 text-xs md:text-sm font-bold tracking-widest uppercase text-gray-400">
          {/* ↓ ここにTOPを追加 */}
          <Link href="#top" className="hover:text-white transition-colors">
            Top
          </Link>
          <Link href="#qualifications" className="hover:text-white transition-colors">
            Qualifications
          </Link>
          <Link href="#skills" className="hover:text-white transition-colors">
            Skills
          </Link>
          <Link href="#projects" className="hover:text-white transition-colors">
            Projects
          </Link>
        </div>
      </div>
    </nav>
  );
}