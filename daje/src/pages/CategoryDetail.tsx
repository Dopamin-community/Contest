import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, ArrowLeft, Heart, Star, ChevronDown, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import { MOCK_POSTS } from '../constants';
import Badge from '../components/Badge';

export default function CategoryDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const label = searchParams.get('label') || '카테고리';
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState('전체');

  const tabs = ['전체', '전단지·포스터·인쇄물', 'SNS·광고소재·썸네일', '로고·브랜딩'];

  // Filter posts based on category (mocking for now)
  const filteredPosts = MOCK_POSTS.slice(0, 5);

  return (
    <div className={cn(
      "min-h-screen pb-24 transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-lg",
        theme === 'dark' ? 'bg-black/80 border-white/10' : 'bg-white/80 border-gray-100'
      )}>
        <div className="px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-1">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold">{label}</h1>
          </div>
          <button onClick={() => navigate('/search')} className="p-1">
            <SearchIcon size={24} />
          </button>
        </div>

        <div className="flex items-center gap-2 px-5 pb-2 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-shrink-0 px-4 py-2 text-sm font-bold transition-all border-b-2",
                activeTab === tab 
                  ? "text-primary border-primary" 
                  : "text-text-muted border-transparent"
              )}
            >
              {tab}
            </button>
          ))}
          <button className="flex-shrink-0 p-2 text-text-muted">
            <ChevronDown size={20} />
          </button>
        </div>
      </header>

      <main className="p-5 space-y-8">
        {filteredPosts.map((post) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => navigate(`/talent/${post.id}`)}
            className="group cursor-pointer border-b border-white/5 pb-6"
          >
            <div className="flex gap-4 mb-4">
              <div className="relative w-28 h-28 flex-shrink-0">
                <img
                  src={post.thumbnail}
                  className="w-full h-full rounded-xl object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                {post.isPro && (
                  <div className="absolute top-2 left-2 bg-primary text-black text-[8px] font-black px-1.5 py-0.5 rounded-md">
                    prime
                  </div>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between py-0.5">
                <div>
                  <h4 className="font-bold text-base line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                    {post.title || `${post.userName}님의 재능 나눔`}
                  </h4>
                  <div className="flex items-center gap-1 text-xs text-text-muted mb-1">
                    <span>{post.location}</span>
                    <span>·</span>
                    <span>{post.createdAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-black text-base">재능 스왑</span>
                    <Badge variant="primary" className="text-[9px] px-1.5 py-0.5">{post.give[0]}</Badge>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1 text-xs font-bold">
                    <Star size={12} fill="#FFD700" className="text-yellow-400" />
                    <span>5.0</span>
                  </div>
                  <div className="flex items-center gap-3 text-text-muted">
                    <div className="flex items-center gap-1">
                      <MessageSquare size={14} />
                      <span className="text-xs">12</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart size={14} />
                      <span className="text-xs">8</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Horizontal Scroll Thumbnails */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {[1, 2, 3, 4, 5].map((i) => (
                <img
                  key={i}
                  src={`https://picsum.photos/seed/thumb${post.id}${i}/200/200`}
                  className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
          </motion.div>
        ))}
      </main>
    </div>
  );
}
