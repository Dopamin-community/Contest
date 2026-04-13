import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import { MOCK_POSTS } from '../constants';
import TalentCard from '../components/TalentCard';

export default function Search() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');

  return (
    <div className={cn(
      "min-h-screen pb-24 transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className={cn(
        "sticky top-0 z-50 px-5 py-4 border-b backdrop-blur-lg",
        theme === 'dark' ? 'bg-black/80 border-white/10' : 'bg-white/80 border-gray-100'
      )}>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-1">
            <ArrowLeft size={24} />
          </button>
          <div className={cn(
            "flex-1 flex items-center gap-3 px-4 py-2.5 rounded-2xl transition-all",
            theme === 'dark' ? "bg-white/5" : "bg-gray-100"
          )}>
            <SearchIcon size={20} className="text-text-muted" />
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="검색어를 입력하세요"
              className="flex-1 bg-transparent focus:outline-none font-medium"
            />
          </div>
        </div>
      </header>

      <main className="p-5">
        <section className="mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar flex-nowrap touch-pan-x">
            {['전체', '스포츠', '음악', '자기개발', '영상편집', '부동산'].map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all flex-shrink-0",
                  selectedCategory === cat 
                    ? 'bg-primary text-black' 
                    : theme === 'dark' ? 'bg-surface text-text-muted border border-white/5' : 'bg-gray-100 text-gray-500'
                )}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </section>

        <section className="space-y-0.5">
          <h3 className="text-lg font-bold mb-4 px-1">추천 재능</h3>
          {MOCK_POSTS.slice(0, 5).map((post) => (
            <TalentCard key={post.id} post={post} onClick={() => navigate(`/talent/${post.id}`)} />
          ))}
        </section>
      </main>
    </div>
  );
}
