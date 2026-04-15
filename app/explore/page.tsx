import postsData from '@/data/posts.json';
import usersData from '@/data/users.json';
import Sidebar from '@/components/Sidebar';
import Feed from '@/components/Feed';
import { Post } from '@/components/PostCard';
import Link from 'next/link';

const posts = postsData as Post[];

export default function ExplorePage() {
  return (
    <main className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-20 py-16 px-8 min-h-screen">
      <Sidebar className="hidden md:block w-[280px] flex-shrink-0" />
      
      <div className="flex-grow max-w-2xl">
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-16 leading-[0.85] text-white">
          Explore
        </h1>
        
        <div className="mb-20">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-10">Trending Creators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {usersData.slice(0, 4).map(user => (
              <Link href={`/profile/${user.id}`} key={user.id} className="group">
                <div className="bg-[#050505] border border-white/5 p-8 hover:border-white/20 transition-all duration-500">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center font-black text-xs text-white/40 group-hover:border-white/30 transition-all duration-500">
                      {user.username.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-black text-lg tracking-tighter text-white group-hover:translate-x-1 transition-transform duration-500">@{user.username}</p>
                      <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.1em] mt-1">{user.name}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-10">Discover Archive</h2>
        <Feed initialPosts={posts} />
      </div>

      <div className="hidden lg:block w-[320px] flex-shrink-0">
        <div className="bg-[#050505] p-10 border border-white/5 sticky top-32 hover:border-white/10 transition-all duration-700">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] mb-12 text-white/20">Archive Topics</h2>
          <div className="space-y-12">
            <div className="cursor-pointer group">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/20 group-hover:text-white/40 transition-colors">Technology</p>
              <p className="font-black text-lg tracking-tighter text-white group-hover:translate-x-1 transition-transform duration-500 mt-2">NEXTJS 15</p>
            </div>
            <div className="cursor-pointer group">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/20 group-hover:text-white/40 transition-colors">Development</p>
              <p className="font-black text-lg tracking-tighter text-white group-hover:translate-x-1 transition-transform duration-500 mt-2">TYPESCRIPT 5.0</p>
            </div>
            <div className="cursor-pointer group">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/20 group-hover:text-white/40 transition-colors">Visual Design</p>
              <p className="font-black text-lg tracking-tighter text-white group-hover:translate-x-1 transition-transform duration-500 mt-2">MINIMALISM</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
