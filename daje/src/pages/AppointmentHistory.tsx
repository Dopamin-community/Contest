import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CalendarCheck, ChevronRight, X, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import Badge from '../components/Badge';

export default function AppointmentHistory() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [filter, setFilter] = useState<'진행 중' | '완료' | '취소'>('진행 중');

  const historyItems = [
    { id: '1', title: '기초부터 배우는 영상 편집', partner: '김태우', date: '2026-04-10', status: '진행 중' },
    { id: '2', title: 'React 기초 스왑', partner: '이지은', date: '2026-04-05', status: '완료' },
    { id: '3', title: '피아노 기초', partner: '박지민', date: '2026-04-01', status: '취소' },
    { id: '4', title: '영어 회화', partner: '최유진', date: '2026-03-28', status: '완료' },
  ];

  const filteredHistory = historyItems.filter(item => item.status === filter);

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
        <h2 className="font-bold">약속 내역</h2>
        <div className="w-6" />
      </header>

      <div className="p-5">
        <div className="flex gap-2 mb-8">
          {(['진행 중', '완료', '취소'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "flex-1 py-3 rounded-2xl font-bold text-sm transition-all",
                filter === f 
                  ? "bg-primary text-black" 
                  : "bg-surface text-text-muted"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredHistory.length > 0 ? (
              filteredHistory.map(item => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="toss-card border-white/5 py-5 group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-primary">{item.partner}님과의 약속</span>
                    <span className="text-[10px] text-text-muted">{item.date}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-base group-hover:text-primary transition-colors">{item.title}</h4>
                    <ChevronRight size={18} className="text-text-muted" />
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-text-muted"
              >
                <CalendarCheck size={48} className="mb-4 opacity-10" />
                <p className="text-sm">해당하는 약속 내역이 없습니다.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
