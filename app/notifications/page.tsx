import Sidebar from '@/components/Sidebar';

const notifications = [
  { id: 1, type: 'LIKE', user: 'coder_js', content: 'liked your post', timestamp: '2m' },
  { id: 2, type: 'REPLY', user: 'rust_ace', content: 'commented on your post: "Great work!"', timestamp: '1h' },
  { id: 3, type: 'FOLLOW', user: 'dev_hero', content: 'started following you', timestamp: '3h' },
  { id: 4, type: 'LIKE', user: 'coder_js', content: 'liked your comment', timestamp: '5h' },
  { id: 5, type: 'MENTION', user: 'rust_ace', content: 'mentioned you in a post', timestamp: '1d' },
];

export default function NotificationsPage() {
  return (
    <main className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-20 py-16 px-8 min-h-screen">
      <Sidebar className="hidden md:block w-[280px] flex-shrink-0" />
      
      <div className="flex-grow max-w-2xl">
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-16 leading-[0.85] text-white">
          Inbox
        </h1>
        
        <div className="space-y-1">
          {notifications.map((n) => (
            <div key={n.id} className="bg-[#050505] border-b border-white/5 p-10 hover:bg-[#0a0a0a] transition-all duration-500 cursor-pointer group">
              <div className="flex items-start gap-8">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 pt-1 group-hover:text-white/40 transition-colors">
                  {n.type}
                </span>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-lg font-black tracking-tighter text-white">@{n.user}</p>
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.1em]">{n.timestamp}</p>
                  </div>
                  <p className="text-base font-medium text-white/60 leading-relaxed tracking-tight">{n.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden lg:block w-[320px] flex-shrink-0">
        <div className="bg-[#050505] p-10 border border-white/5 sticky top-32 hover:border-white/10 transition-all duration-700">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] mb-12 text-white/20">Preferences</h2>
          <div className="space-y-8">
            <button className="w-full text-left text-[11px] font-black uppercase tracking-[0.25em] text-white/40 hover:text-white transition-all duration-300">Push Archive</button>
            <button className="w-full text-left text-[11px] font-black uppercase tracking-[0.25em] text-white/40 hover:text-white transition-all duration-300">Privacy Control</button>
            <button className="w-full text-left text-[11px] font-black uppercase tracking-[0.25em] text-white/40 hover:text-white transition-all duration-300">Ghost Mode</button>
          </div>
        </div>
      </div>
    </main>
  );
}
