'use client';

import { useState, useMemo } from 'react';
import Fuse from 'fuse.js';
import { Post } from './PostCard';

interface SearchProps {
  posts: Post[];
  onResults: (results: Post[]) => void;
}

export default function Search({ posts, onResults }: SearchProps) {
  const [query, setQuery] = useState('');

  const fuse = useMemo(() => {
    return new Fuse(posts, {
      keys: ['content', 'username'],
      threshold: 0.3,
    });
  }, [posts]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    if (!value) {
      onResults(posts);
      return;
    }

    const results = fuse.search(value).map(result => result.item);
    onResults(results);
  };

  return (
    <div className="mb-12 relative group">
      <input
        type="text"
        placeholder="SEARCH ARCHIVE..."
        value={query}
        onChange={handleSearch}
        className="w-full px-8 py-6 bg-transparent border border-white/5 focus:outline-none focus:border-white/20 text-xs font-black uppercase tracking-[0.3em] text-white placeholder:text-white/20 transition-all duration-500"
      />
      <span className="absolute right-8 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase tracking-widest text-white/20 group-focus-within:text-white transition-colors duration-500 pointer-events-none">
        Find
      </span>
    </div>
  );
}
