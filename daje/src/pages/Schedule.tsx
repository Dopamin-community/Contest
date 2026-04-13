import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, ChevronRight, X, Trash2, Edit2, Check, XCircle, ChevronLeft, AlertCircle, RefreshCw, Search, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { cn } from '../lib/utils';
import Badge from '../components/Badge';

import { useNavigate } from 'react-router-dom';

interface Appointment {
  id: string;
  userName: string;
  title: string;
  date: string;
  time: string;
  location: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected' | 'canceled';
}

export default function Schedule() {
  const navigate = useNavigate();
  const [currentDate] = useState(new Date(2026, 3, 7)); // April 7, 2026
  
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      userName: '김태우',
      title: '기초부터 배우는 영상 편집',
      date: '2026-04-10',
      time: '14:00 - 16:00',
      location: '서교동 스터디룸 A',
      content: '기초 컷 편집 및 자막 작업 실습',
      status: 'pending'
    },
    {
      id: '2',
      userName: '이지은',
      title: 'React 기초 스왑',
      date: '2026-04-12',
      time: '10:00 - 12:00',
      location: '망원동 카페 나비',
      content: '컴포넌트 구조 및 Props/State 이해',
      status: 'approved'
    },
    {
      id: '3',
      userName: '박지민',
      title: '영어 회화 중급',
      date: '2026-04-08',
      time: '18:00 - 19:30',
      location: '연남동 스타벅스',
      content: '비즈니스 영어 표현 익히기',
      status: 'approved'
    }
  ]);

  const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(null);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [showChangeProposal, setShowChangeProposal] = useState(false);
  const [editingMemoId, setEditingMemoId] = useState<string | null>(null);
  const [tempMemo, setTempMemo] = useState('');

  const getDDay = (dateStr: string) => {
    const targetDate = new Date(dateStr);
    const diffTime = targetDate.getTime() - currentDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'D-Day';
    return diffDays > 0 ? `D-${diffDays}` : `D+${Math.abs(diffDays)}`;
  };

  const sortedAppointments = [...appointments].sort((a, b) => {
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  const upcomingAppointments = sortedAppointments
    .filter(a => {
      const aDate = new Date(a.date);
      const diffTime = aDate.getTime() - currentDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays >= 0 && diffDays <= 7 && (a.status === 'approved' || a.status === 'pending');
    });

  const formatTime = (timeStr: string) => {
    const [start] = timeStr.split(' - ');
    const [hourStr, minuteStr] = start.split(':');
    const hour = parseInt(hourStr);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
    return `${period} ${displayHour}:${minuteStr}`;
  };

  const handleStatusChange = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    if (selectedAppt?.id === id) {
      setSelectedAppt(prev => prev ? { ...prev, status } : null);
    }
    setShowCancelConfirm(false);
  };

  return (
    <div className="pb-24 px-5 pt-6 max-w-lg mx-auto min-h-screen bg-black text-white overflow-x-hidden">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">일정</h1>
        <button 
          onClick={() => navigate('/schedule/calendar')}
          className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary hover:bg-white/10 transition-all active:scale-95"
        >
          <CalendarIcon size={24} />
        </button>
      </header>

      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider">다가오는 약속 (최근 7일)</h3>
          <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded-lg font-black border border-primary/20">
            {upcomingAppointments.length}개
          </span>
        </div>

        {upcomingAppointments.length > 0 ? (
          <div className="space-y-4">
            {upcomingAppointments.map((appt) => (
              <motion.div
                key={appt.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedAppt(appt)}
                className="toss-card cursor-pointer group relative overflow-hidden"
              >
                {appt.status === 'approved' && (
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-primary" />
                )}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      {appt.status === 'pending' && <Badge variant="secondary" className="text-[10px] px-2 py-0.5">승인 대기 중</Badge>}
                      {appt.status === 'approved' && (
                        <div className="bg-primary/20 text-primary text-[10px] font-black px-2 py-0.5 rounded-lg border border-primary/30">
                          {getDDay(appt.date)}
                        </div>
                      )}
                      {appt.status === 'rejected' && <Badge variant="outline" className="text-[10px] border-red-500 text-red-500">거절됨</Badge>}
                      {appt.status === 'canceled' && <Badge variant="outline" className="text-[10px] border-white/20 text-text-muted">취소됨</Badge>}
                    </div>
                    <h3 className="font-bold text-xl leading-tight">{appt.title}</h3>
                    <p className="text-sm text-text-muted mt-1">{appt.userName}님</p>
                  </div>
                  <div className="bg-surface p-2 rounded-xl group-hover:bg-white/10 transition-colors">
                    <ChevronRight size={20} className="text-text-muted group-hover:text-white" />
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5 text-text-muted">
                    <CalendarIcon size={14} />
                    <span className="font-medium">{appt.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1.5 rounded-xl border border-primary/20">
                    <Clock size={14} />
                    <span className="font-black">{appt.time.split(' - ')[0]}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white/5 border border-dashed border-white/10 rounded-[40px] py-20 text-center">
            <CalendarIcon size={48} className="text-white/5 mx-auto mb-4" />
            <p className="text-text-muted text-sm font-medium">다가오는 약속이 없습니다.</p>
          </div>
        )}
      </div>

      <div className="mt-12 space-y-6">
        <h3 className="text-sm font-bold text-text-muted px-1 uppercase tracking-wider">전체 일정 목록</h3>
        <div className="space-y-3">
          {sortedAppointments.map((appt) => (
            <button
              key={appt.id}
              onClick={() => setSelectedAppt(appt)}
              className="w-full bg-white/5 border border-white/10 rounded-3xl p-4 flex items-center justify-between hover:bg-white/10 transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  appt.status === 'approved' ? "bg-primary/20 text-primary" : "bg-white/10 text-text-muted"
                )}>
                  <CalendarIcon size={20} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">{appt.userName}님과의 약속</p>
                  <p className="text-[11px] text-text-muted">{appt.date} · {appt.time.split(' - ')[0]}</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-text-muted" />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedAppt && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-black flex flex-col"
          >
            <header className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <button onClick={() => { setSelectedAppt(null); setShowCancelConfirm(false); setShowChangeProposal(false); }}><X size={24} /></button>
              <h2 className="font-bold">일정 상세</h2>
              <div className="w-6" />
            </header>

            <div className="flex-1 p-6 overflow-y-auto space-y-8 no-scrollbar pb-safe-bottom">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                   <label className="text-xs font-bold text-text-muted uppercase tracking-widest">약속 정보</label>
                   {selectedAppt.status === 'pending' && <Badge variant="secondary">승인 대기 중</Badge>}
                   {selectedAppt.status === 'approved' && <Badge variant="primary">확정된 약속</Badge>}
                   {selectedAppt.status === 'canceled' && <Badge variant="outline" className="text-red-500 border-red-500/30">취소된 약속</Badge>}
                </div>
                <h1 className="text-2xl font-bold">{selectedAppt.title}</h1>
                <p className="text-primary font-bold">{selectedAppt.userName}님과 함께</p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface flex items-center justify-center text-primary">
                    <CalendarIcon size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">날짜</p>
                    <p className="font-bold">{selectedAppt.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface flex items-center justify-center text-primary">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">시간</p>
                    <p className="font-bold">{formatTime(selectedAppt.time)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface flex items-center justify-center text-primary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">장소</p>
                    <p className="font-bold">{selectedAppt.location}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-widest">메모</label>
                  {editingMemoId !== selectedAppt.id && (
                    <button 
                      onClick={() => {
                        setEditingMemoId(selectedAppt.id);
                        setTempMemo(selectedAppt.content);
                      }}
                      className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-primary"
                    >
                      <Edit2 size={14} />
                    </button>
                  )}
                </div>
                
                {editingMemoId === selectedAppt.id ? (
                  <div className="space-y-3">
                    <div className="relative">
                      <textarea
                        value={tempMemo}
                        onChange={(e) => setTempMemo(e.target.value.slice(0, 30))}
                        className="w-full bg-surface border border-primary/30 rounded-2xl p-4 text-sm focus:outline-none focus:border-primary transition-colors resize-none h-24"
                        placeholder="메모를 입력하세요 (최대 30자)"
                      />
                      <span className={cn(
                        "absolute bottom-3 right-3 text-[10px] font-bold",
                        tempMemo.length >= 30 ? "text-red-500" : "text-text-muted"
                      )}>
                        {tempMemo.length}/30
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setEditingMemoId(null)}
                        className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-2xl text-sm font-bold transition-colors"
                      >
                        취소
                      </button>
                      <button 
                        onClick={() => {
                          const updatedAppts = appointments.map(a => a.id === selectedAppt.id ? { ...a, content: tempMemo } : a);
                          setAppointments(updatedAppts);
                          setSelectedAppt({ ...selectedAppt, content: tempMemo });
                          setEditingMemoId(null);
                        }}
                        className="flex-1 py-3 bg-primary text-black hover:bg-primary/90 rounded-2xl text-sm font-bold transition-colors flex items-center justify-center gap-2"
                      >
                        <Check size={16} />
                        저장하기
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="w-full bg-surface p-4 rounded-2xl text-sm leading-relaxed">
                    {selectedAppt.content || "메모가 없습니다."}
                  </div>
                )}
              </div>

              {selectedAppt.status === 'pending' && (
                <div className="pt-4 space-y-3">
                  <p className="text-center text-sm text-text-muted mb-4">상대방의 요청을 확인해주세요</p>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleStatusChange(selectedAppt.id, 'rejected')}
                      className="flex-1 py-4 rounded-2xl font-bold bg-white/5 flex items-center justify-center gap-2"
                    >
                      <XCircle size={20} /> 거절하기
                    </button>
                    <button 
                      onClick={() => handleStatusChange(selectedAppt.id, 'approved')}
                      className="flex-1 py-4 rounded-2xl font-bold bg-primary text-black flex items-center justify-center gap-2"
                    >
                      <Check size={20} /> 승인하기
                    </button>
                  </div>
                </div>
              )}

              {selectedAppt.status === 'approved' && (
                <div className="pt-4 space-y-3">
                  <button 
                    onClick={() => setShowChangeProposal(true)}
                    className="w-full py-4 rounded-2xl font-bold bg-primary text-black flex items-center justify-center gap-2"
                  >
                    <RefreshCw size={20} /> 일정 변경하기
                  </button>
                  <button 
                    onClick={() => setShowCancelConfirm(true)}
                    className="w-full py-4 rounded-2xl font-bold bg-white/5 text-red-500 flex items-center justify-center gap-2"
                  >
                    <Trash2 size={20} /> 일정 취소하기
                  </button>
                </div>
              )}
            </div>

            {/* Cancel Confirmation Modal */}
            <AnimatePresence>
              {showCancelConfirm && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center p-6">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    onClick={() => setShowCancelConfirm(false)}
                  />
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative bg-surface p-8 rounded-[32px] w-full max-w-sm text-center"
                  >
                    <AlertCircle size={48} className="text-red-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-4">일정을 취소하시겠습니까?</h3>
                    <p className="text-sm text-text-muted leading-relaxed mb-8">
                      파트너에게 사전에 공유 후 취소해주세요.<br />
                      사전에 동의 없이 취소할 경우 매너 점수나 약속 잡을 때 불이익이 있을 수 있습니다.
                    </p>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => setShowCancelConfirm(false)}
                        className="flex-1 py-4 rounded-2xl font-bold bg-white/5"
                      >
                        돌아가기
                      </button>
                      <button 
                        onClick={() => {
                          navigate('/chat/1', { 
                            state: { 
                              cancel: {
                                date: selectedAppt.date,
                                time: selectedAppt.time,
                                location: selectedAppt.location
                              }
                            } 
                          });
                        }}
                        className="flex-1 py-4 rounded-2xl font-bold bg-red-500 text-white"
                      >
                        확인
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Change Proposal Modal */}
            <AnimatePresence>
              {showChangeProposal && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center p-6">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    onClick={() => setShowChangeProposal(false)}
                  />
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative bg-surface p-8 rounded-[32px] w-full max-w-sm text-center"
                  >
                    <RefreshCw size={48} className="text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-4">일정 변경 제안</h3>
                    <p className="text-sm text-text-muted leading-relaxed mb-8">
                      상대방에게 새로운 일정을 제안합니다.<br />
                      상대방이 승인하면 일정이 변경됩니다.
                    </p>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => setShowChangeProposal(false)}
                        className="flex-1 py-4 rounded-2xl font-bold bg-white/5"
                      >
                        취소
                      </button>
                      <button 
                        onClick={() => {
                          navigate('/chat/1', { 
                            state: { 
                              change: true
                            } 
                          });
                        }}
                        className="flex-1 py-4 rounded-2xl font-bold bg-primary text-black"
                      >
                        제안하기
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
