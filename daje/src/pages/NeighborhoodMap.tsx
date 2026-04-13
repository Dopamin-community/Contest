import React, { useState } from 'react';
import { MapPin, Search, Navigation, X, MessageCircle, ArrowLeft, User, MessageSquare, Plus } from 'lucide-react';
import Badge from '../components/Badge';
import { MOCK_POSTS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { TalentPost } from '../types';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

export default function NeighborhoodMap() {
  const [selectedPerson, setSelectedPerson] = useState<TalentPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const { theme } = useTheme();
  const navigate = useNavigate();

  const categories = ['포장주문', '할인중', '붕어빵', '음식점', '재능교환', '스터디'];

  return (
    <div className="h-screen flex flex-col bg-[#121212] max-w-lg mx-auto relative overflow-hidden">
      {/* Top Search & Categories */}
      <div className="absolute top-0 left-0 right-0 z-50 p-5 pt-8 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 relative">
            <div className={cn(
              "flex items-center gap-3 px-4 py-3.5 rounded-2xl shadow-2xl backdrop-blur-md",
              "bg-[#2A2A2E] border border-white/5"
            )}>
              <Search className="text-gray-400" size={20} />
              <input
                type="text"
                placeholder="집 근처 업체 검색"
                className="bg-transparent border-none flex-1 focus:outline-none text-sm font-medium text-white"
              />
              <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
                <User size={18} className="text-gray-300" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2",
                "bg-[#2A2A2E] border border-white/5 text-gray-300 shadow-lg",
                selectedCategory === cat && "bg-gray-700 text-white border-white/20"
              )}
            >
              {cat === '포장주문' && <span className="text-orange-400">🛍️</span>}
              {cat === '할인중' && <span className="text-orange-500">%</span>}
              {cat === '붕어빵' && <span className="text-yellow-600">🐟</span>}
              {cat === '음식점' && <span className="text-orange-600">🍴</span>}
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Map Content (Simulated Dark Map) */}
      <div className="flex-1 relative">
        <div className="absolute inset-0 bg-[#1a1c1e]">
          {/* Simulated Map Grid/Lines */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} />
          
          {/* Map Labels */}
          <div className="absolute top-1/4 left-1/4 text-[10px] text-gray-500 font-bold">트레이드타워</div>
          <div className="absolute top-1/3 right-1/4 text-[10px] text-gray-500 font-bold">현대오토에버 삼성사옥</div>
          <div className="absolute bottom-1/3 left-1/3 text-[10px] text-gray-500 font-bold">삼성역</div>
          <div className="absolute bottom-1/4 right-1/3 text-[10px] text-gray-500 font-bold">엠디엠타워</div>
        </div>
        
        {/* Markers */}
        <div className="absolute top-[45%] left-[40%]">
          <div className="relative group">
            <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center animate-pulse">
              <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center shadow-lg">
                <Plus size={14} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Person Markers */}
        {MOCK_POSTS.slice(0, 3).map((post, i) => (
          <motion.button
            key={post.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedPerson(post)}
            className="absolute z-20"
            style={{ 
              top: `${35 + i * 15}%`, 
              left: `${20 + i * 35}%` 
            }}
          >
            <div className="relative flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-full border-2 border-white shadow-2xl overflow-hidden bg-white">
                <img src={post.userAvatar} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <span className="bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full text-[8px] font-bold text-white border border-white/10">
                {post.userName}
              </span>
            </div>
          </motion.button>
        ))}

        {/* News Popup */}
        <div className="absolute bottom-48 left-8 z-30">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#2A2A2E]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl max-w-[180px]"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold text-white">새소식</span>
              <span className="text-[10px] text-gray-500">34분 전</span>
            </div>
            <p className="text-[10px] text-gray-300 leading-relaxed line-clamp-2">
              앉기만 해도 바른 자세가 유지되는 방석 '지쿠션'을 소...
            </p>
          </motion.div>
        </div>

        {/* Map Controls */}
        <div className="absolute bottom-28 left-6 flex flex-col gap-3 z-40">
          <button className="w-12 h-12 bg-[#2A2A2E] rounded-full flex items-center justify-center shadow-2xl text-white border border-white/10">
            <Navigation size={20} />
          </button>
        </div>

        <div className="absolute bottom-28 right-6 z-40">
          <button className="w-14 h-14 bg-[#1DB954] rounded-full flex items-center justify-center shadow-2xl text-white transition-transform active:scale-95">
            <MessageSquare size={24} className="fill-white" />
          </button>
        </div>
      </div>

      {/* Person Detail Overlay */}
      <AnimatePresence>
        {selectedPerson && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="absolute bottom-24 left-0 right-0 z-[60] px-4"
          >
            <div className="bg-[#1C1C1E] border border-white/10 p-6 rounded-[32px] shadow-2xl">
              <button 
                onClick={() => setSelectedPerson(null)}
                className="absolute top-4 right-4 text-gray-500"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <img src={selectedPerson.userAvatar} className="w-14 h-14 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg text-white">{selectedPerson.userName}</h3>
                    <Badge variant="trust">다제 지수 85</Badge>
                  </div>
                  <p className="text-xs text-gray-500">{selectedPerson.location} · {selectedPerson.distance}</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-2">가르쳐드려요</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPerson.give.map(s => <Badge key={s} variant="primary">{s}</Badge>)}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => navigate(`/talent/${selectedPerson.id}`)}
                className="w-full toss-button bg-primary text-black font-bold"
              >
                자세히 보기
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
