import usersData from '@/data/users.json';
import Link from 'next/link';

interface User {
  id: string;
  name: string;
  username: string;
  bio: string;
}

const users = usersData as User[];

export async function generateStaticParams() {
  return users.map((user) => ({
    id: user.id,
  }));
}

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = users.find((u) => u.id === id);

  if (!user) return <div className="max-w-2xl mx-auto py-24 text-center font-black uppercase tracking-widest text-white/20">User Not Found</div>;

  return (
    <div className="max-w-4xl mx-auto py-24 px-8">
      <Link href="/" className="inline-block mb-20 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 hover:text-white transition-colors duration-500">
        ← BACK TO ARCHIVE
      </Link>

      <div className="bg-[#050505] border border-white/5 hover:border-white/10 transition-all duration-700 overflow-hidden group">
        <div className="h-64 bg-white/[0.02] border-b border-white/5" />
        <div className="px-12 -mt-24 pb-20 text-center sm:text-left">
          <div className="w-48 h-48 bg-black border border-white/10 rounded-full mx-auto sm:mx-0 flex items-center justify-center font-black text-5xl uppercase text-white group-hover:border-white/30 transition-all duration-700">
            {user.username.substring(0, 2)}
          </div>
          
          <div className="mt-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
            <div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase text-white leading-[0.85]">{user.name}</h1>
              <p className="text-[11px] font-black text-white/20 mt-6 tracking-[0.3em] uppercase">@{user.username}</p>
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
              <button className="bg-white text-black px-12 py-4 text-[11px] font-black uppercase tracking-[0.25em] hover:bg-white/90 transition-all duration-500 active:scale-95">
                Follow
              </button>
              <button className="border border-white/10 text-white px-12 py-4 text-[11px] font-black uppercase tracking-[0.25em] hover:bg-white/5 transition-all duration-500 active:scale-95">
                Message
              </button>
            </div>
          </div>

          <p className="mt-12 text-white/60 text-xl leading-relaxed font-medium tracking-tight max-w-2xl">{user.bio}</p>
        </div>
      </div>

      <div className="mt-24">
        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-12">Recent Archive Activity</h2>
        <div className="text-center py-40 border border-dashed border-white/5 group hover:border-white/20 transition-all duration-700">
          <p className="text-white/20 font-black uppercase tracking-[0.3em] text-xs group-hover:text-white/40 transition-colors">No data found</p>
        </div>
      </div>
    </div>
  );
}
