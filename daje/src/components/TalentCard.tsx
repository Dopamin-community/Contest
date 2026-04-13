import { TalentPost } from '../types';
import Badge from './Badge';
import { MapPin, Clock, User, MessageSquare, MoreVertical, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';

interface TalentCardProps {
  post: TalentPost;
  onClick?: () => void;
  key?: string | number;
}

export default function TalentCard({ post, onClick }: TalentCardProps) {
  const { theme } = useTheme();

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "flex flex-col py-5 border-b cursor-pointer transition-colors",
        theme === 'dark' ? "border-white/5 hover:bg-white/5" : "border-gray-100 hover:bg-gray-50"
      )}
    >
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div className="relative">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold text-lg line-clamp-2">{post.title}</h3>
          </div>
          <div className="flex items-center gap-1 text-text-muted text-xs mb-3">
            <span>{post.location}</span>
            <span>·</span>
            <span>{post.createdAt}</span>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles size={12} className="text-primary" />
              <span className="text-[10px] font-bold text-primary">{post.userName}님의 재능</span>
              <span className="text-[10px] font-black text-primary ml-1">{post.give[0]}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-start items-center gap-4 text-text-muted">
          <div className="flex items-center gap-1">
            <User size={14} />
            <span className="text-xs">124</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageSquare size={14} />
            <span className="text-xs">{post.reviews?.length || 0}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
