import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, X, Calendar as CalendarIcon, Clock, MapPin, Edit2, Check, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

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

export default function FullCalendar() {
  const navigate = useNavigate();
  const [viewDate, setViewDate] = useState(new Date(2026, 3, 1)); // April 2026
  const [selectedDate, setSelectedDate] = useState<number | null>(7);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showDetailSheet, setShowDetailSheet] = useState(false);
  const [pickerMode, setPickerMode] = useState<'calendar' | 'wheel'>('calendar');
  const [editingMemoId, setEditingMemoId] = useState<string | null>(null);
  const [tempMemo, setTempMemo] = useState('');

  const yearWheelRef = useRef<HTMLDivElement>(null);
  const monthWheelRef = useRef<HTMLDivElement>(null);

  // Wheel Picker simulation helpers
  const years = Array.from({ length: 21 }, (_, i) => 2015 + i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  useEffect(() => {
    if (pickerMode === 'wheel' && showMonthPicker) {
      const yearIdx = years.indexOf(viewDate.getFullYear());
      const monthIdx = months.indexOf(viewDate.getMonth() + 1);

      if (yearWheelRef.current) {
        yearWheelRef.current.scrollTop = yearIdx * 56; // 56 is h-14
      }
      if (monthWheelRef.current) {
        monthWheelRef.current.scrollTop = monthIdx * 56;
      }
    }
  }, [pickerMode, showMonthPicker, viewDate]);

  // Mock data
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

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const paddingDays = Array.from({ length: firstDayOfMonth }, (_, i) => null);

  const changeMonth = (offset: number) => {
    setViewDate(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
    setSelectedDate(null);
  };

  const changeYear = (offset: number) => {
    setViewDate(prev => new Date(prev.getFullYear() + offset, prev.getMonth(), 1));
    setSelectedDate(null);
  };

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.x > 100) {
      changeMonth(-1);
    } else if (info.offset.x < -100) {
      changeMonth(1);
    }
  };

  const appointmentsForSelectedDate = appointments.filter(a => {
    const aDate = new Date(a.date);
    return aDate.getDate() === selectedDate && 
           aDate.getMonth() === currentMonth && 
           aDate.getFullYear() === currentYear &&
           (a.status === 'approved' || a.status === 'pending');
  });

  const handleDateClick = (d: number) => {
    setSelectedDate(d);
    setShowDetailSheet(true);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-10 overflow-hidden relative">
      <header className="flex items-center justify-between px-5 py-4 border-b border-white/10 sticky top-0 bg-black/80 backdrop-blur-md z-50">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-bold text-lg">전체 캘린더</h1>
        <div className="w-10" />
      </header>

      <motion.div 
        animate={{ y: showDetailSheet ? -50 : 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="px-5 pt-6 max-w-lg mx-auto"
      >
        {/* Calendar Header */}
        <div className="flex items-center gap-2 mb-8 px-2">
          <div 
            className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setShowMonthPicker(true)}
          >
            <span className="font-bold text-2xl">{currentYear}년 {currentMonth + 1}월</span>
            <ChevronDown size={24} className="text-white/40" />
          </div>
        </div>

        {/* Weekday Labels */}
        <div className="grid grid-cols-7 gap-y-3 text-center mb-4">
          {['일', '월', '화', '수', '목', '금', '토'].map((d, i) => (
            <span key={d} className={cn(
              "text-[10px] font-black uppercase tracking-widest",
              i === 0 ? "text-red-500" : (i === 6 ? "text-blue-400" : "text-text-muted")
            )}>{d}</span>
          ))}
        </div>

        {/* Calendar Grid */}
        <motion.div 
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          className="grid grid-cols-7 gap-px bg-white/10 rounded-[40px] overflow-hidden border border-white/10 cursor-grab active:cursor-grabbing shadow-2xl"
        >
          {paddingDays.map((_, i) => (
            <div key={`pad-${i}`} className="aspect-square bg-[#121212]/50" />
          ))}
          {days.map(d => {
            const dayAppts = appointments.filter(a => {
              const aDate = new Date(a.date);
              return aDate.getDate() === d && aDate.getMonth() === currentMonth && aDate.getFullYear() === currentYear && a.status !== 'canceled';
            });
            const isToday = d === new Date().getDate() && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear();
            const isSelected = d === selectedDate;
            
            return (
              <button 
                key={d}
                onClick={() => handleDateClick(d)}
                className={cn(
                  "min-h-[110px] bg-[#1a1a1a] flex flex-col items-center pt-3 gap-1 transition-all relative",
                  isSelected ? "bg-primary/10" : "hover:bg-white/5"
                )}
              >
                <div className="flex flex-col items-center gap-0.5">
                  <span className={cn(
                    "text-xs font-black w-8 h-8 flex items-center justify-center rounded-full transition-all",
                    isSelected 
                      ? "bg-primary text-black scale-110 shadow-lg shadow-primary/20" 
                      : (isToday ? "text-primary border border-primary/30" : "text-white/70")
                  )}>{d}</span>
                </div>
                
                <div className="flex flex-col gap-1 w-full px-1 mt-1">
                  {dayAppts.map((appt, idx) => (
                    <div 
                      key={idx}
                      className={cn(
                        "text-[9px] py-1 px-1 rounded-md font-bold shadow-sm whitespace-nowrap overflow-hidden text-ellipsis text-center",
                        appt.status === 'approved' ? "bg-blue-500 text-white" : "bg-primary text-black"
                      )}
                    >
                      {appt.userName}
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Month Picker Bottom Sheet */}
      <AnimatePresence>
        {showMonthPicker && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMonthPicker(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a] border-t border-white/10 rounded-t-[40px] z-[70] p-6 pb-12 shadow-2xl"
            >
              <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-8" />
              
              <div className="flex flex-col mb-6">
                <div className="flex items-center justify-between">
                  <div 
                    className="flex items-center gap-1 cursor-pointer"
                    onClick={() => setPickerMode(pickerMode === 'calendar' ? 'wheel' : 'calendar')}
                  >
                    <h2 className="text-2xl font-bold text-white">
                      {currentYear}년 {currentMonth + 1}월
                    </h2>
                    {pickerMode === 'calendar' ? (
                      <ChevronRight size={24} className="text-primary" />
                    ) : (
                      <ChevronDown size={24} className="text-primary" />
                    )}
                  </div>
                  
                  {pickerMode === 'calendar' && (
                    <button 
                      onClick={() => changeYear(1)} 
                      className="p-2 hover:bg-white/10 rounded-full transition-colors"
                      title="다음 연도"
                    >
                      <ChevronRight size={24} className="text-white/40" />
                    </button>
                  )}
                </div>
                
                {pickerMode === 'calendar' && (
                  <div className="flex justify-end gap-2 mt-1">
                    <button 
                      onClick={() => changeMonth(-1)} 
                      className="p-2 hover:bg-white/10 rounded-full transition-colors"
                      title="이전 달"
                    >
                      <ChevronLeft size={24} className="text-primary" />
                    </button>
                    <button 
                      onClick={() => changeMonth(1)} 
                      className="p-2 hover:bg-white/10 rounded-full transition-colors"
                      title="다음 달"
                    >
                      <ChevronRight size={24} className="text-primary" />
                    </button>
                  </div>
                )}
              </div>

              {pickerMode === 'calendar' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-7 text-center mb-2">
                    {['일', '월', '화', '수', '목', '금', '토'].map((d, i) => (
                      <span key={d} className={cn(
                        "text-[10px] font-bold uppercase tracking-widest",
                        i === 0 ? "text-red-500" : "text-text-muted"
                      )}>{d}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-y-2">
                    {paddingDays.map((_, i) => (
                      <div key={`pad-${i}`} className="aspect-square" />
                    ))}
                    {days.map(d => {
                      const isToday = d === new Date().getDate() && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear();
                      const isSelected = d === selectedDate;
                      const hasAppts = appointments.some(a => {
                        const aDate = new Date(a.date);
                        return aDate.getDate() === d && aDate.getMonth() === currentMonth && aDate.getFullYear() === currentYear && a.status !== 'canceled';
                      });

                      return (
                        <button
                          key={d}
                          onClick={() => {
                            setSelectedDate(d);
                            setShowMonthPicker(false);
                            setShowDetailSheet(true);
                          }}
                          className="aspect-square flex flex-col items-center justify-center relative gap-0.5"
                        >
                          <span className={cn(
                            "text-sm font-bold w-10 h-10 flex items-center justify-center rounded-full transition-all",
                            isSelected ? "bg-primary text-black" : (isToday ? "text-primary border border-primary/30" : "text-white")
                          )}>
                            {d}
                          </span>
                          {hasAppts && (
                            <div className="w-1 h-1 rounded-full bg-primary" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="relative h-72 overflow-hidden flex items-center justify-center bg-white/5 rounded-3xl border border-white/10">
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-14 bg-white/10 pointer-events-none z-0" />
                  <div className="absolute inset-0 pointer-events-none z-10">
                    <div className="h-[40%] bg-gradient-to-b from-[#1a1a1a] to-transparent" />
                    <div className="h-[20%]" />
                    <div className="h-[40%] bg-gradient-to-t from-[#1a1a1a] to-transparent" />
                  </div>
                  
                  <div className="flex w-full h-full relative z-20">
                    {/* Year Wheel */}
                    <div 
                      ref={yearWheelRef}
                      className="flex-1 overflow-y-scroll no-scrollbar snap-y snap-mandatory py-28"
                    >
                      {years.map(y => (
                        <div 
                          key={y}
                          onClick={() => setViewDate(new Date(y, currentMonth, 1))}
                          className={cn(
                            "h-14 flex items-center justify-center text-2xl font-bold snap-center transition-all duration-300",
                            currentYear === y ? "text-white opacity-100 scale-110" : "text-white/20 opacity-40 scale-90"
                          )}
                        >
                          {y}년
                        </div>
                      ))}
                    </div>
                    
                    {/* Month Wheel */}
                    <div 
                      ref={monthWheelRef}
                      className="flex-1 overflow-y-scroll no-scrollbar snap-y snap-mandatory py-28"
                    >
                      {months.map(m => (
                        <div 
                          key={m}
                          onClick={() => setViewDate(new Date(currentYear, m - 1, 1))}
                          className={cn(
                            "h-14 flex items-center justify-center text-2xl font-bold snap-center transition-all duration-300",
                            currentMonth + 1 === m ? "text-white opacity-100 scale-110" : "text-white/20 opacity-40 scale-90"
                          )}
                        >
                          {m}월
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Appointment Detail Bottom Sheet */}
      <AnimatePresence>
        {showDetailSheet && selectedDate && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDetailSheet(false)}
              className="fixed inset-0 bg-black/40 z-[60]"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a] border-t border-white/10 rounded-t-[40px] z-[70] p-6 pb-12 shadow-2xl max-h-[70vh] overflow-y-auto no-scrollbar"
            >
              <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-6" />
              <div className="flex items-center justify-between mb-6 px-1">
                <h3 className="text-lg font-bold">
                  {currentMonth + 1}월 {selectedDate}일 일정
                </h3>
                <button 
                  onClick={() => setShowDetailSheet(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={20} className="text-text-muted" />
                </button>
              </div>

              {appointmentsForSelectedDate.length > 0 ? (
                <div className="space-y-4">
                  {appointmentsForSelectedDate.map(appt => (
                    <motion.div 
                      key={appt.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white/5 border border-white/10 rounded-[32px] p-6"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-bold text-xl mb-1">{appt.title}</h4>
                          <p className="text-sm text-primary font-bold">{appt.userName}님과의 약속</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => {
                              setShowDetailSheet(false);
                              navigate('/schedule');
                            }}
                            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-text-muted"
                            title="일정 상세 보기"
                          >
                            <FileText size={18} />
                          </button>
                          <div className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                            appt.status === 'approved' ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "bg-primary/20 text-primary border border-primary/30"
                          )}>
                            {appt.status === 'approved' ? '확정' : '대기'}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-text-muted">
                          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                            <Clock size={16} className="text-primary" />
                          </div>
                          <span className="text-sm font-medium">{appt.time}</span>
                        </div>
                        <div className="flex items-center gap-3 text-text-muted">
                          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                            <MapPin size={16} className="text-primary" />
                          </div>
                          <span className="text-sm font-medium truncate">{appt.location}</span>
                        </div>
                        
                        <div className="pt-4 mt-4 border-t border-white/5">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-text-muted uppercase tracking-wider">메모</span>
                            {editingMemoId !== appt.id && (
                              <button 
                                onClick={() => {
                                  setEditingMemoId(appt.id);
                                  setTempMemo(appt.content);
                                }}
                                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-primary"
                              >
                                <Edit2 size={14} />
                              </button>
                            )}
                          </div>
                          
                          {editingMemoId === appt.id ? (
                            <div className="space-y-3">
                              <div className="relative">
                                <textarea
                                  value={tempMemo}
                                  onChange={(e) => setTempMemo(e.target.value.slice(0, 30))}
                                  className="w-full bg-white/5 border border-primary/30 rounded-2xl p-4 text-sm focus:outline-none focus:border-primary transition-colors resize-none h-24"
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
                                    setAppointments(prev => prev.map(a => a.id === appt.id ? { ...a, content: tempMemo } : a));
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
                            <p className="text-sm text-white/80 leading-relaxed bg-white/5 p-4 rounded-2xl">
                              {appt.content || '입력된 메모가 없습니다.'}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <CalendarIcon size={48} className="text-white/5 mx-auto mb-4" />
                  <p className="text-text-muted font-medium">일정이 없습니다.</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
