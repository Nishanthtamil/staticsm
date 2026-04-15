'use client';

import { useState } from 'react';
import Link from 'next/link';

export interface Post {
  id: string;
  username: string;
  content: string;
  timestamp: string;
  likes: number;
  comments?: { username: string; content: string; timestamp: string }[];
}

export default function PostCard({ post: initialPost }: { post: Post }) {
  const [likes, setLikes] = useState(initialPost.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(initialPost.comments || []);
  const [newComment, setNewComment] = useState('');

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const comment = {
      username: 'you',
      content: newComment,
      timestamp: 'Just now'
    };
    
    setComments([...comments, comment]);
    setNewComment('');
  };

  return (
    <div className="bg-[#050505] border-b border-white/5 p-8 md:p-10 mb-2 hover:bg-[#0a0a0a] transition-all duration-500 group">
      <div className="flex items-center mb-8">
        <Link href={`/profile/${initialPost.username}`}>
          <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full mr-4 cursor-pointer overflow-hidden flex items-center justify-center font-black text-xs uppercase tracking-widest text-white/50 group-hover:border-white/20 transition-all duration-500">
            {initialPost.username.substring(0, 2)}
          </div>
        </Link>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <Link href={`/profile/${initialPost.username}`}>
              <p className="font-black text-white hover:text-white/70 cursor-pointer tracking-tighter text-lg transition-colors">@{initialPost.username}</p>
            </Link>
            <p className="text-[10px] uppercase font-black tracking-[0.2em] text-white/30">{initialPost.timestamp}</p>
          </div>
        </div>
      </div>
      
      <p className="text-white/90 my-8 leading-[1.8] font-medium text-lg tracking-tight max-w-2xl">{initialPost.content}</p>
      
      <div className="flex space-x-12 text-white/40 font-black text-[11px] uppercase tracking-[0.25em] pt-8 border-t border-white/5">
        <button 
          onClick={handleLike}
          className={`hover:text-white flex items-center gap-3 transition-all duration-300 ${isLiked ? 'text-white' : ''}`}
        >
          {isLiked ? 'LIKED' : 'LIKE'} <span className="text-[10px] text-white/20">•</span> {likes}
        </button>
        <button 
          onClick={() => setShowComments(!showComments)}
          className="hover:text-white flex items-center gap-3 transition-all duration-300"
        >
          REPLY <span className="text-[10px] text-white/20">•</span> {comments.length}
        </button>
        <button className="hover:text-white flex items-center gap-3 transition-all duration-300">
          SHARE
        </button>
      </div>

      {showComments && (
        <div className="mt-10 pt-10 border-t border-white/5 animate-in fade-in slide-in-from-top-4 duration-700 ease-out">
          <div className="space-y-8 mb-10">
            {comments.map((c, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-black text-white/30">
                  {c.username.substring(0, 1)}
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-2 text-white/40">@{c.username}</p>
                  <p className="text-base font-medium text-white/80 leading-relaxed">{c.content}</p>
                </div>
              </div>
            ))}
          </div>
          
          <form onSubmit={handleComment} className="flex gap-4">
            <input
              type="text"
              placeholder="YOUR THOUGHTS..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 bg-white/5 border border-white/5 px-6 py-4 rounded-none text-xs font-black tracking-widest text-white focus:outline-none focus:border-white/20 transition-all duration-500 placeholder:text-white/20 uppercase"
            />
            <button 
              type="submit"
              disabled={!newComment.trim()}
              className="bg-white text-black px-10 py-4 text-[11px] font-black uppercase tracking-[0.25em] disabled:opacity-20 transition-all duration-500 hover:bg-white/90"
            >
              SEND
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
