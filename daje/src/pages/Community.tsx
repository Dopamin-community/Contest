import React, { useState } from 'react';
import { Search, Bell, Menu, MessageSquare, ThumbsUp, MoreVertical, Plus, Heart, Share2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../lib/utils';
import Badge from '../components/Badge';

interface PollOption {
  id: string;
  label: string;
  votes: number;
}

interface PollPost {
  id: number;
  user: string;
  avatar: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  likes: number;
  comments: number;
  category: string;
  votedOptionId?: string;
}

export default function Community() {
  const { theme } = useTheme();
  const [polls, setPolls] = useState<PollPost[]>([
    {
      id: 1,
      user: '음악대장',
      avatar: 'https://picsum.photos/seed/music/100/100',
      category: '음악',
      question: '음악 배울 때 가장 먼저 배우고 싶은 악기는?',
      options: [
        { id: 'o1', label: '드럼 (스트레스 해소 최고!)', votes: 145 },
        { id: 'o2', label: '기타 (감성 끝판왕)', votes: 89 },
        { id: 'o3', label: '피아노 (기본기 정석)', votes: 67 },
      ],
      totalVotes: 301,
      likes: 24,
      comments: 12,
    },
    {
      id: 2,
      user: '코딩장인',
      avatar: 'https://picsum.photos/seed/code/100/100',
      category: '개발',
      question: '요즘 가장 핫한 프레임워크는 뭐라고 생각하시나요?',
      options: [
        { id: 'o4', label: 'Next.js (대세는 대세)', votes: 210 },
        { id: 'o5', label: 'Remix (떠오르는 샛별)', votes: 45 },
        { id: 'o6', label: 'Vue (여전한 인기)', votes: 32 },
      ],
      totalVotes: 287,
      likes: 45,
      comments: 34,
    }
  ]);

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [expandedComments, setExpandedComments] = useState<number[]>([]);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleComments = (pollId: number) => {
    setExpandedComments(prev => 
      prev.includes(pollId) ? prev.filter(id => id !== pollId) : [...prev, pollId]
    );
  };

  const handleVote = (pollId: number, optionId: string) => {
    setPolls(prev => prev.map(poll => {
      if (poll.id === pollId && !poll.votedOptionId) {
        return {
          ...poll,
          votedOptionId: optionId,
          options: poll.options.map(opt => 
            opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
          ),
          totalVotes: poll.totalVotes + 1
        };
      }
      return poll;
    }));
  };

  return (
    <div className={cn(
      "pb-24 max-w-lg mx-auto min-h-screen transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className={cn(
        "px-5 pt-6 pb-4 sticky top-0 z-20",
        theme === 'dark' ? 'bg-black' : 'bg-white'
      )}>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">커뮤니티</h1>
          <div className="flex gap-4">
            <Search size={24} />
            <Bell size={24} />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['전체', '음악', '개발', '운동', '외국어'].map((cat, i) => (
            <button
              key={cat}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap",
                i === 0 
                  ? 'bg-primary text-black' 
                  : theme === 'dark' ? 'bg-surface text-text-muted' : 'bg-gray-100 text-gray-500'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="px-5 space-y-6 mt-4">
        {polls.map((poll) => (
          <div key={poll.id} className={cn(
            "toss-card border-none p-6",
            theme === 'dark' ? 'bg-surface' : 'bg-gray-50 border border-gray-100'
          )}>
            <div className="flex items-center gap-3 mb-6">
              <img src={poll.avatar} className="w-10 h-10 rounded-xl" referrerPolicy="no-referrer" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold">{poll.user}</span>
                  <Badge variant="secondary" className="text-[9px] px-1.5 py-0">{poll.category}</Badge>
                </div>
                <p className="text-[10px] text-text-muted">방금 전</p>
              </div>
              <button><MoreVertical size={18} className="text-text-muted" /></button>
            </div>

            <h3 className="text-lg font-bold mb-6 leading-tight">{poll.question}</h3>

            <div className="space-y-3 mb-6">
              {poll.options.map((option) => {
                const percentage = Math.round((option.votes / poll.totalVotes) * 100);
                const isVoted = poll.votedOptionId === option.id;
                const showResults = !!poll.votedOptionId;
                
                return (
                  <button
                    key={option.id}
                    disabled={showResults}
                    onClick={() => handleVote(poll.id, option.id)}
                    className={cn(
                      "w-full relative h-16 rounded-2xl overflow-hidden transition-all active:scale-[0.98] group",
                      theme === 'dark' ? 'bg-black/40' : 'bg-white border border-gray-100'
                    )}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: showResults ? `${percentage}%` : 0 }}
                      className={cn(
                        "absolute inset-y-0 left-0 transition-all duration-1000",
                        isVoted ? "bg-primary/30" : "bg-text-muted/10"
                      )}
                    />
                    <div className="absolute inset-0 px-6 flex items-center justify-between font-bold">
                      <div className="flex items-center gap-3">
                        {showResults && isVoted && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                        <span className={cn(
                          "text-sm transition-colors",
                          isVoted ? "text-primary" : (theme === 'dark' ? "text-white" : "text-black")
                        )}>{option.label}</span>
                      </div>
                      {showResults && (
                        <motion.span 
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className={cn(
                            "text-sm",
                            isVoted ? "text-primary" : "text-text-muted"
                          )}
                        >
                          {percentage}%
                        </motion.span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1.5 text-text-muted hover:text-red-500 transition-colors">
                  <Heart size={18} />
                  <span className="text-xs font-bold">{poll.likes}</span>
                </button>
                <button 
                  onClick={() => toggleComments(poll.id)}
                  className={cn(
                    "flex items-center gap-1.5 transition-colors",
                    expandedComments.includes(poll.id) ? "text-primary" : "text-text-muted"
                  )}
                >
                  <MessageSquare size={18} />
                  <span className="text-xs font-bold">{poll.comments}</span>
                </button>
              </div>
              <p className="text-[11px] text-text-muted font-medium">{poll.totalVotes}명 참여 중</p>
            </div>

            <AnimatePresence>
              {expandedComments.includes(poll.id) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 space-y-4">
                    {[1, 2].map(i => (
                      <div key={i} className="flex gap-3">
                        <img src={`https://picsum.photos/seed/comment${i}/100/100`} className="w-8 h-8 rounded-lg" referrerPolicy="no-referrer" />
                        <div className={cn(
                          "flex-1 p-3 rounded-2xl text-xs",
                          theme === 'dark' ? "bg-black/40" : "bg-white border border-gray-100"
                        )}>
                          <div className="flex justify-between mb-1">
                            <span className="font-bold">익명 사용자 {i}</span>
                            <span className="text-[10px] text-text-muted">1시간 전</span>
                          </div>
                          <p className="text-text-muted">저도 {i === 1 ? '드럼' : '기타'} 배우고 싶어요! 마포구 근처에서 스왑하실 분?</p>
                        </div>
                      </div>
                    ))}
                    <div className={cn(
                      "flex gap-2 p-2 rounded-xl mt-2",
                      theme === 'dark' ? "bg-black/60" : "bg-gray-100"
                    )}>
                      <input 
                        type="text" 
                        placeholder="댓글을 입력하세요..." 
                        className="flex-1 bg-transparent text-xs px-2 focus:outline-none"
                      />
                      <button className="text-primary font-bold text-xs px-2">등록</button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={cn(
              "fixed bottom-28 right-6 w-12 h-12 rounded-full flex items-center justify-center shadow-2xl z-[50] transition-all active:scale-90",
              theme === 'dark' ? "bg-white text-black" : "bg-black text-white"
            )}
          >
            <ArrowRight size={24} className="-rotate-90" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
