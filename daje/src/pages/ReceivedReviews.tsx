import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserRound, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';

export default function ReceivedReviews() {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const reviews = [
    { id: '1', partner: '박지민', title: '영어 회화 중급', content: '발음 교정을 정말 꼼꼼하게 해주셔서 큰 도움이 되었습니다. 다음에도 또 뵙고 싶어요!', date: '2026-04-02', rating: 5 },
    { id: '2', partner: '최유진', title: '필라테스 기초', content: '자세를 하나하나 잡아주셔서 운동 효과가 확실하네요. 친절한 설명 감사합니다.', date: '2026-03-29', rating: 5 },
    { id: '3', partner: '이준호', title: '기타 연주', content: '코드 잡는 법부터 차근차근 알려주셔서 좋았습니다.', date: '2026-03-20', rating: 4 },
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
        <h2 className="font-bold">상대방이 쓴 약속 후기</h2>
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
                <p className="text-[10px] font-bold text-secondary mb-1">{review.partner}님이 남긴 후기</p>
                <h4 className="font-bold text-sm">{review.title}</h4>
              </div>
              <div className="flex items-center gap-1 text-secondary">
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
            <UserRound size={48} className="mb-4 opacity-10" />
            <p className="text-sm">받은 후기가 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
