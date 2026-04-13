import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Calendar as CalendarIcon, Clock, X, Sparkles, ChevronRight, ChevronLeft, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import Badge from '../components/Badge';
import { MOCK_POSTS } from '../constants';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [step, setStep] = useState(1);
  
  const post = MOCK_POSTS.find(p => p.id === id) || MOCK_POSTS[0];
  
  // Step 1: Select Talent to Learn
  const [selectedLearn, setSelectedLearn] = useState<string[]>([]);
  
  // My talents (automatically included in the request)
  const myTalents = ['피아노', '영어 회화'];

  // Step 2: Desired Location
  const [location, setLocation] = useState('');
  const [locationSearch, setLocationSearch] = useState('');
  const [locationSuggestions, setLocationSuggestions] = useState(['역삼동', '서초동', '삼성동', '논현동', '대치동']);

  // Step 3: Select Dates
  const [slots, setSlots] = useState<{ date: string; dateAny: boolean }[]>([
    { date: '', dateAny: false },
    { date: '', dateAny: false },
  ]);

  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);

  const daysInMonth = 30;
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const currentDay = 8;

  const handleLearnToggle = (talent: string) => {
    if (selectedLearn.includes(talent)) {
      setSelectedLearn(selectedLearn.filter(t => t !== talent));
    } else if (selectedLearn.length < 2) {
      setSelectedLearn([...selectedLearn, talent]);
    }
  };

  const handleSlotChange = (index: number, updates: Record<string, any>) => {
    const newSlots = [...slots];
    newSlots[index] = { ...newSlots[index], ...updates };
    setSlots(newSlots);
  };

  const handleComplete = () => {
    // In a real app, this would send a message to the chat
    navigate(`/chat/${post.id}`, { 
      replace: true,
      state: { 
        bookingRequest: { 
          learn: selectedLearn, 
          give: myTalents,
          location,
          slots 
        } 
      } 
    });
  };

  const timeOptions = [
    '상관없음', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
  ];

  const renderSlotSummary = (slot: typeof slots[0]) => {
    if (slot.dateAny) return "날짜 상관없음";
    return slot.date ? `날짜: ${slot.date}` : "날짜를 선택해주세요";
  };

  return (
    <div className={cn(
      "min-h-screen flex flex-col max-w-lg mx-auto transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className={cn(
        "flex items-center justify-between px-5 py-4 border-b sticky top-0 z-10 backdrop-blur-lg",
        theme === 'dark' ? 'bg-black/80 border-white/10' : 'bg-white/80 border-gray-100'
      )}>
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)}><ArrowLeft size={24} /></button>
        <h2 className="font-bold">약속 잡기 ({step}/3)</h2>
        <div className="w-6" />
      </header>

      <div className="flex-1 p-6 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-bold leading-tight mb-2">
                  {post.userName}님에게<br />어떤 재능을 배우고 싶나요?
                </h3>
                <p className="text-sm text-text-muted">최대 2개까지 선택할 수 있어요.</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {post.give.map(talent => (
                  <button
                    key={talent}
                    onClick={() => handleLearnToggle(talent)}
                    className={cn(
                      "p-5 rounded-2xl border-2 text-left flex items-center justify-between transition-all",
                      selectedLearn.includes(talent)
                        ? "border-primary bg-primary/10"
                        : "border-transparent bg-surface"
                    )}
                  >
                    <span className="font-bold">{talent}</span>
                    {selectedLearn.includes(talent) && <Check size={20} className="text-primary" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-bold leading-tight mb-2">
                  희망하는 장소를<br />알려주세요
                </h3>
                <p className="text-sm text-text-muted">만나서 재능을 나눌 장소를 입력해주세요.</p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                    placeholder="동네 이름이나 장소 검색 (예: 역삼동)"
                    className={cn(
                      "w-full p-5 rounded-2xl border-none font-bold shadow-sm focus:outline-none",
                      theme === 'dark' ? "bg-surface text-white" : "bg-gray-100 text-black"
                    )}
                  />
                </div>

                <div className="space-y-2">
                  {/* Selected Location (Always at top if exists) */}
                  {location && (
                    <button
                      onClick={() => {
                        setLocation('');
                        setLocationSearch('');
                      }}
                      className={cn(
                        "w-full p-5 rounded-2xl text-left flex items-center justify-between transition-all bg-primary/10 border-2 border-primary"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <MapPin size={18} className="text-primary" />
                        <span className="font-bold">{location}</span>
                      </div>
                      <Check size={20} className="text-primary" />
                    </button>
                  )}

                  {/* Suggestions/Search Results */}
                  {['장소 상관없음', ...locationSuggestions]
                    .filter(s => s.includes(locationSearch) && s !== location)
                    .map(s => (
                    <button
                      key={s}
                      onClick={() => {
                        setLocation(s);
                        setLocationSearch(s);
                      }}
                      className={cn(
                        "w-full p-5 rounded-2xl text-left flex items-center justify-between transition-all bg-surface border-2 border-transparent"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <MapPin size={18} className="text-text-muted" />
                        <span className="font-bold">{s}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 pb-24"
            >
              <div>
                <h3 className="text-2xl font-bold leading-tight mb-2">
                  희망하는 날짜를<br />2가지 선택해주세요
                </h3>
                <p className="text-sm text-text-muted">상대방과 조율하기 위한 후보 날짜입니다.</p>
              </div>

              <div className="space-y-6">
                {slots.map((slot, index) => (
                  <div key={index} className="toss-card border-white/5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-primary uppercase tracking-widest">후보 {index + 1}</span>
                    </div>

                    <div className="space-y-3">
                      <button
                        onClick={() => { setActiveSlotIndex(index); setShowCalendar(true); }}
                        className={cn(
                          "w-full p-5 rounded-2xl text-left flex items-center justify-between",
                          theme === 'dark' ? "bg-white/5" : "bg-gray-50"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <CalendarIcon size={20} className="text-text-muted" />
                          <span className="font-bold">
                            {slot.dateAny ? "날짜 상관없음" : (slot.date || "날짜 선택")}
                          </span>
                        </div>
                        <ChevronRight size={20} className="text-text-muted" />
                      </button>
                    </div>

                    <button 
                      onClick={() => handleSlotChange(index, { dateAny: !slot.dateAny })}
                      className={cn(
                        "w-full p-4 rounded-2xl border transition-all",
                        slot.dateAny 
                          ? "bg-primary text-black border-primary" 
                          : "bg-primary/5 border-primary/10 text-primary"
                      )}
                    >
                      <p className="text-xs font-bold text-center">
                        날짜 상관없음
                      </p>
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-5 pb-safe-bottom border-t border-white/10 bg-black/80 backdrop-blur-lg z-20 max-w-lg mx-auto h-24 flex items-center">
        <button
          disabled={
            (step === 1 && selectedLearn.length === 0) || 
            (step === 2 && !location) ||
            (step === 3 && slots.some(s => !s.date && !s.dateAny))
          }
          onClick={() => step < 3 ? setStep(step + 1) : handleComplete()}
          className={cn(
            "toss-button",
            (
              (step === 1 && selectedLearn.length === 0) || 
              (step === 2 && !location) ||
              (step === 3 && slots.some(s => !s.date && !s.dateAny))
            ) ? "bg-surface text-text-muted cursor-not-allowed" : "bg-primary text-black"
          )}
        >
          {step === 3 ? "신청 완료하기" : "다음으로"}
        </button>
      </div>

      {/* Pretty Calendar Modal */}
      <AnimatePresence>
        {showCalendar && activeSlotIndex !== null && (
          <div className="fixed inset-0 z-[150] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCalendar(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={cn(
                "relative w-full max-w-lg rounded-t-[40px] p-8 pb-12 shadow-2xl",
                theme === 'dark' ? 'bg-surface' : 'bg-white'
              )}
            >
              <div className="w-12 h-1.5 bg-text-muted/20 rounded-full mx-auto mb-8" />
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold">날짜 선택</h2>
                <button 
                  onClick={() => {
                    handleSlotChange(activeSlotIndex, { dateAny: true });
                    setShowCalendar(false);
                  }}
                  className="text-primary font-bold text-sm"
                >
                  날짜 상관없음
                </button>
              </div>

              <div className="grid grid-cols-7 gap-2 mb-8">
                {['일', '월', '화', '수', '목', '금', '토'].map(d => (
                  <span key={d} className="text-center text-[10px] font-bold text-text-muted uppercase">{d}</span>
                ))}
                {days.map(d => {
                  const dateStr = `2026-04-${d.toString().padStart(2, '0')}`;
                  const isSelected = slots[activeSlotIndex].date === dateStr;
                  const isToday = d === currentDay;
                  
                  return (
                    <button
                      key={d}
                      onClick={() => {
                        handleSlotChange(activeSlotIndex, { date: dateStr, dateAny: false });
                        setShowCalendar(false);
                      }}
                      className={cn(
                        "aspect-square rounded-xl flex items-center justify-center font-bold text-sm transition-all",
                        isSelected ? "bg-primary text-black" : (isToday ? "border border-primary/50 text-primary" : "hover:bg-white/5")
                      )}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
