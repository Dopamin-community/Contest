import { Home, MapPin, MessageCircle, Calendar, User } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: '홈', path: '/' },
    { icon: MapPin, label: '지도', path: '/map' },
    { icon: MessageCircle, label: '메시지', path: '/chat' },
    { icon: Calendar, label: '일정', path: '/schedule' },
    { icon: User, label: '마이페이지', path: '/profile' },
  ];

  return (
    <nav className={cn(
      "fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-black/40 border-t border-white/10 px-6 pt-3 pb-safe-bottom z-50 transition-all duration-300"
    )}>
      <div className="flex justify-between items-center max-w-lg mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-1 transition-colors",
                isActive ? "text-primary" : "text-text-muted"
              )
            }
          >
            <item.icon size={24} strokeWidth={2} />
            <span className="text-[10px] font-bold">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
