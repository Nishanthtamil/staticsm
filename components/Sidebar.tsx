import Link from 'next/link';

export default function Sidebar({ className }: { className?: string }) {
  return (
    <aside className={className}>
      <nav className="space-y-8 sticky top-32">
        <Link href="/" className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.25em] text-white/50 hover:text-white transition-all duration-300">
          Home Feed
        </Link>
        <Link href="/explore" className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.25em] text-white/50 hover:text-white transition-all duration-300">
          Explore
        </Link>
        <Link href="/notifications" className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.25em] text-white/50 hover:text-white transition-all duration-300">
          Notifications
        </Link>
        <Link href="/messages" className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.25em] text-white/50 hover:text-white transition-all duration-300">
          Messages
        </Link>
        <div className="pt-8 border-t border-white/5">
          <div className="bg-[#050505] p-8 border border-white/5 group hover:border-white/20 transition-all duration-500">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">System Update</p>
            <p className="text-xs text-white/60 mt-4 font-medium leading-relaxed tracking-tight">Interactive posting, liking, and real-time comments now active.</p>
          </div>
        </div>
      </nav>
    </aside>
  );
}
