import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Star, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';

export default function MyReviews() {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const reviews = [
    { id: '1', partner: '김태우', title: '기초부터 배우는 영상 편집', content: '설명을 너무 잘해주셔서 컷 편집이 이제 익숙해졌어요! 감사합니다.', date: '2026-04-12', rating: 5 },
    { id: '2', partner: '이지은', title: 'React 기초 스왑', content: 'Props와 State 개념이 헷갈렸는데 예시를 들어 설명해주셔서 좋았습니다.', date: '2026-04-06', rating: 5 },
  ];

  return (
    <div className={cn(
      "min-h-screen flex flex-col max-w-lg mx-auto transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className={cn(
        "flex items-center justify-between px-5 py-4 border-b sticky top-0 z-10 backdrop-blur-lg",
        theme === 'dark' ? 'bg-black/80 border-white/10' : 'bg-white/80 border-gray-100'
      )}>
        <button onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
        <h2 className="font-bold">내가 쓴 약속 후기</h2>
        <div className="w-6" />
      </header>

      <div className="p-5 space-y-4">
        {reviews.map((review) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="toss-card border-white/5 space-y-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold text-primary mb-1">{review.partner}님에게 남긴 후기</p>
                <h4 className="font-bold text-sm">{review.title}</h4>
              </div>
              <div className="flex items-center gap-1 text-primary">
                <Star size={12} fill="currentColor" />
                <span className="text-xs font-bold">{review.rating}</span>
              </div>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">{review.content}</p>
            <p className="text-[10px] text-text-muted text-right">{review.date}</p>
          </motion.div>
        ))}

        {reviews.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-text-muted">
            <MessageSquare size={48} className="mb-4 opacity-10" />
            <p className="text-sm">작성한 후기가 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
