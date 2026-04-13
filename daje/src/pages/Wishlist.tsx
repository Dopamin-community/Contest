import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MessageCircle, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import { useWishlist } from '../context/WishlistContext';
import Badge from '../components/Badge';

export default function Wishlist() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <div className={cn(
      "min-h-screen pb-24 transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className={cn(
        "sticky top-0 z-50 px-5 py-4 flex items-center gap-4 border-b backdrop-blur-lg",
        theme === 'dark' ? 'bg-black/80 border-white/10' : 'bg-white/80 border-gray-100'
      )}>
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">찜목록</h1>
      </header>

      <main className="p-5 space-y-4">
        <AnimatePresence mode="popLayout">
          {wishlist.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={cn(
                "p-4 rounded-[32px] flex items-center justify-between transition-all",
                theme === 'dark' ? 'bg-surface border border-white/5' : 'bg-gray-50 border border-gray-100'
              )}
            >
              <div 
                className="flex items-center gap-4 flex-1 cursor-pointer"
                onClick={() => navigate(`/talent/${item.id}`)}
              >
                <img 
                  src={item.avatar} 
                  className="w-16 h-16 rounded-2xl object-cover" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold">{item.name}</span>
                    <Badge variant="trust" className="text-[9px] px-1.5 py-0">{item.tier}</Badge>
                  </div>
                  <p className="text-xs text-primary font-black">{item.talent}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => removeFromWishlist(item.id)}
                  className="p-3 rounded-2xl bg-primary/10 text-primary transition-all active:scale-90"
                >
                  <Star size={20} fill="currentColor" />
                </button>
                <button 
                  onClick={() => navigate(`/chat/${item.id}`)}
                  className={cn(
                    "p-3 rounded-2xl transition-all active:scale-90",
                    theme === 'dark' ? 'bg-white/5 text-white' : 'bg-black/5 text-black'
                  )}
                >
                  <MessageCircle size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {wishlist.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center mb-6",
              theme === 'dark' ? 'bg-surface' : 'bg-gray-100'
            )}>
              <Star size={40} className="text-text-muted" />
            </div>
            <h2 className="text-xl font-bold mb-2">찜한 파트너가 없어요</h2>
            <p className="text-sm text-text-muted">마음에 드는 파트너를 발견하면<br />별표를 눌러 찜해보세요!</p>
            <button 
              onClick={() => navigate('/')}
              className="mt-8 toss-button bg-primary text-black px-8"
            >
              파트너 찾으러 가기
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
