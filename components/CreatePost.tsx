'use client';

import { useState } from 'react';

interface CreatePostProps {
  onPost: (content: string) => void;
}

export default function CreatePost({ onPost }: CreatePostProps) {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onPost(content);
    setContent('');
  };

  return (
    <div className="bg-[#050505] border border-white/5 p-8 group hover:border-white/10 transition-all duration-500">
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="DRAFT SOMETHING..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full bg-transparent border-none focus:ring-0 text-white placeholder:text-white/20 resize-none text-xl min-h-[120px] font-medium tracking-tight uppercase"
        />
        <div className="flex justify-between items-center mt-8 pt-8 border-t border-white/5">
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
            <button type="button" className="hover:text-white/60 transition-colors duration-300">Media</button>
            <button type="button" className="hover:text-white/60 transition-colors duration-300">Poll</button>
          </div>
          <button
            type="submit"
            disabled={!content.trim()}
            className="bg-white text-black px-10 py-3 text-[11px] font-black uppercase tracking-[0.25em] hover:bg-white/90 disabled:opacity-20 transition-all duration-500 active:scale-95"
          >
            Post
          </button>
        </div>
      </form>
    </div>
  );
}
