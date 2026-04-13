import React from 'react';
import { Bell, ChevronLeft, Calendar, MessageSquare, Star, CheckCircle2, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface Notification {
  id: string;
  type: 'request' | 'check' | 'review' | 'status';
  title: string;
  content: string;
  time: string;
  isRead: boolean;
  status?: 'approved' | 'rejected';
}

export default function Notifications() {
  const navigate = useNavigate();
  const notifications: Notification[] = [
    {
      id: '1',
      type: 'request',
      title: '일정 신청',
      content: '김태우님이 "기초부터 배우는 영상 편집" 일정을 신청하였습니다.',
      time: '방금 전',
      isRead: false
    },
    {
      id: '2',
      type: 'status',
      title: '일정 승인 완료',
      content: '이지은님과의 "React 기초 스왑" 일정이 승인되었습니다.',
      time: '2시간 전',
      isRead: true,
      status: 'approved'
    },
    {
      id: '3',
      type: 'review',
      title: '새로운 리뷰',
      content: '박지민님이 회원님의 재능 스왑에 리뷰를 남겼습니다.',
      time: '5시간 전',
      isRead: true
    },
    {
      id: '4',
      type: 'check',
      title: '일정 확인 알림',
      content: '내일 예정된 "피아노 기초" 일정을 확인해주세요.',
      time: '1일 전',
      isRead: true
    }
  ];

  const getIcon = (type: Notification['type'], status?: string) => {
    switch (type) {
      case 'request': return <Calendar className="text-primary" size={20} />;
      case 'status': return status === 'approved' ? <CheckCircle2 className="text-primary" size={20} /> : <XCircle className="text-red-500" size={20} />;
      case 'review': return <Star className="text-yellow-400" size={20} />;
      case 'check': return <Bell className="text-blue-400" size={20} />;
      default: return <MessageSquare className="text-primary" size={20} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10 px-5 py-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">알림</h1>
      </header>

      <div className="divide-y divide-white/5">
        {notifications.map((noti) => (
          <motion.div
            key={noti.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "p-5 flex gap-4 transition-colors active:bg-white/5",
              !noti.isRead && "bg-primary/5"
            )}
          >
            <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center shrink-0">
              {getIcon(noti.type, noti.status)}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-sm">{noti.title}</h3>
                <span className="text-[10px] text-text-muted">{noti.time}</span>
              </div>
              <p className="text-sm text-text-muted leading-relaxed">{noti.content}</p>
            </div>
            {!noti.isRead && (
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
            )}
          </motion.div>
        ))}
      </div>

      {notifications.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-text-muted">
          <Bell size={48} className="mb-4 opacity-20" />
          <p>새로운 알림이 없습니다.</p>
        </div>
      )}
    </div>
  );
}
