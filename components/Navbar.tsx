import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-black/95 backdrop-blur-xl sticky top-0 z-50 border-b border-white/5">
      <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black tracking-tighter text-white">
          STATICSOCIAL
        </Link>
        <div className="flex items-center space-x-10">
          <Link href="/explore" className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white transition hidden sm:block">Explore</Link>
          <Link href="/notifications" className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white transition hidden sm:block">Notifications</Link>
          <button className="bg-white text-black px-8 py-2.5 text-[11px] font-black uppercase tracking-[0.2em] hover:bg-white/90 transition active:scale-95">
            Post
          </button>
          <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-full" />
        </div>
      </div>
    </nav>
  );
}
