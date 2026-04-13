import { MessageSquare, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../lib/utils';

export default function Chat() {
  const { theme } = useTheme();
  const chats = [
    {
      id: 'c1',
      user: '이지은',
      avatar: 'https://picsum.photos/seed/user2/200/200',
      lastMsg: '마포 청년나루에서 2시에 뵐까요?',
      time: '12:45',
      unread: 2,
      isMatching: true,
    },
    {
      id: 'c2',
      user: '박민수',
      avatar: 'https://picsum.photos/seed/user3/200/200',
      lastMsg: '안녕하세요! 영상 편집 배우고 싶어서 연락드렸습니다.',
      time: '어제',
      unread: 0,
      isMatching: false,
    },
  ];

  return (
    <div className={cn(
      "pb-24 px-5 pt-6 max-w-lg mx-auto min-h-screen transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <h1 className="text-2xl font-bold mb-8">채팅</h1>

      <div className="space-y-2">
        {chats.map((chat) => (
          <Link
            key={chat.id}
            to={`/chat/${chat.id}`}
            className={cn(
              "flex items-center gap-4 p-4 rounded-3xl transition-colors",
              theme === 'dark' ? 'hover:bg-surface' : 'hover:bg-gray-100'
            )}
          >
            <div className="relative">
              <img src={chat.avatar} alt={chat.user} className="w-14 h-14 rounded-2xl object-cover" referrerPolicy="no-referrer" />
              {chat.isMatching && (
                <div className="absolute -bottom-1 -right-1 bg-primary p-1 rounded-full border-2 border-white">
                  <ShieldCheck size={12} className="text-black" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-lg">{chat.user}</span>
                <span className="text-xs text-text-muted">{chat.time}</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-sm text-text-muted truncate">{chat.lastMsg}</p>
                {chat.unread > 0 && (
                  <span className="bg-primary text-black text-[10px] font-black px-1.5 py-0.5 rounded-full">
                    {chat.unread}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {chats.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-text-muted">
          <MessageSquare size={48} strokeWidth={1.5} className="mb-4 opacity-20" />
          <p className="font-medium">아직 대화 중인 상대가 없어요.</p>
        </div>
      )}
    </div>
  );
}
