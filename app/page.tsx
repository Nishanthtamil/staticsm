import postsData from '@/data/posts.json';
import Sidebar from '@/components/Sidebar';
import Feed from '@/components/Feed';
import { Post } from '@/components/PostCard';

const posts = postsData as Post[];

export default function Home() {
  return (
    <main className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-20 py-16 px-8 min-h-screen">
      <Sidebar className="hidden md:block w-[280px] flex-shrink-0" />
      
      <div className="flex-grow flex justify-center">
        <Feed initialPosts={posts} />
      </div>

      <div className="hidden lg:block w-[320px] flex-shrink-0">
        <div className="bg-[#050505] p-10 border border-white/5 sticky top-32 hover:border-white/10 transition-all duration-700">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] mb-12 text-white/20">Archive Trending</h2>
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
          
          <div className="mt-16 pt-8 border-t border-white/5">
            <button className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 hover:text-white transition-colors duration-500">
              View All Topics
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
