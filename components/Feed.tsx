'use client';

import { useState } from 'react';
import PostCard, { Post } from './PostCard';
import Search from './Search';
import CreatePost from './CreatePost';

export default function Feed({ initialPosts }: { initialPosts: Post[] }) {
  const [allPosts, setAllPosts] = useState<Post[]>(initialPosts);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>(initialPosts);

  const handleNewPost = (content: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      username: 'you',
      content,
      timestamp: 'Just now',
      likes: 0,
      comments: []
    };
    
    const updatedPosts = [newPost, ...allPosts];
    setAllPosts(updatedPosts);
    setFilteredPosts(updatedPosts);
  };

  return (
    <div className="flex-1 max-w-2xl">
      <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-16 leading-[0.85] text-white">
        Feed
      </h1>
      
      <div className="space-y-12">
        <CreatePost onPost={handleNewPost} />
        <Search posts={allPosts} onResults={setFilteredPosts} />
        
        <div className="space-y-1">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <div className="text-center py-40 border border-dashed border-white/5 group hover:border-white/20 transition-all duration-700">
              <p className="text-white/20 font-black uppercase tracking-[0.3em] text-xs group-hover:text-white/40 transition-colors">Void</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
