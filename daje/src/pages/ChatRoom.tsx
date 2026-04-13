import { useState, useEffect, useRef, RefObject } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Send, Sparkles, MapPin, Calendar, Check, X, AlertCircle, RefreshCw, ChevronRight, PlusCircle, Search, MessageSquareText, Camera, Trash2, Clock, Star, User, Quote, Award, ShieldCheck } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { Curriculum } from '../types';
import Badge from '../components/Badge';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { COLORS } from '../constants';

import { useTheme } from '../context/ThemeContext';
import { useWishlist } from '../context/WishlistContext';

export default function ChatRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [curriculum, setCurriculum] = useState<Curriculum | null>(null);
  const [showCurriculum, setShowCurriculum] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [inputText, setInputText] = useState('');
  const [hasActedOnBooking, setHasActedOnBooking] = useState(false);
  const [currentSchedule, setCurrentSchedule] = useState({
    date: '4월 10일 (금)',
    time: '14:00 - 16:00',
    location: '마포 청년나루'
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState([
    { id: 1, sender: 'other', text: '안녕하세요 태우님! 영상 편집 꼭 배우고 싶었는데 매칭되어 기뻐요 :)', type: 'text' },
    { id: 2, sender: 'me', text: '저도요 지은님! Next.js 포트폴리오 만드는 게 목표인데 잘 부탁드립니다.', type: 'text' }
  ]);

  const bookingRequest = location.state?.bookingRequest;
  const incomingProposal = location.state?.proposal;
  const incomingCancel = location.state?.cancel;
  const incomingChange = location.state?.change;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (incomingProposal) {
      proposeChange(incomingProposal.date, incomingProposal.time, incomingProposal.location);
      window.history.replaceState({}, document.title);
    }
    if (incomingCancel) {
      addMessage({ 
        sender: 'other', 
        type: 'schedule_canceled',
        data: {
          date: incomingCancel.date || '4월 10일 (금)',
          time: incomingCancel.time || '14:00 - 16:00',
          location: incomingCancel.location || '마포 청년나루'
        }
      });
      setIsConfirmed(false);
      window.history.replaceState({}, document.title);
    }
    if (incomingChange) {
      setIsChangeMode(true);
      setShowDirectInput(true);
      window.history.replaceState({}, document.title);
    }
  }, [incomingProposal, incomingCancel, incomingChange]);

  useEffect(() => {
    const fetchCurriculum = async () => {
      setLoading(true);
      const data = await geminiService.generateCurriculum(
        ['영상 편집', 'Premiere Pro'],
        ['Next.js', 'React'],
        '영상 편집과 웹 개발 기초 스왑'
      );
      setCurriculum(data);
      setLoading(false);
    };
    fetchCurriculum();
  }, []);

  const [showCopilot, setShowCopilot] = useState(false);
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [showLocationShare, setShowLocationShare] = useState(false);
  const [showPhrases, setShowPhrases] = useState(false);
  const [showAddPhrase, setShowAddPhrase] = useState(false);
  const [showEditPhrase, setShowEditPhrase] = useState(false);
  const [editingPhraseIndex, setEditingPhraseIndex] = useState<number | null>(null);
  const [newPhrase, setNewPhrase] = useState('');
  const [phrases, setPhrases] = useState(['안녕하세요!', '약속 장소에 도착했습니다.', '조금 늦을 것 같아요.', '감사합니다!']);

  const [showDirectTimePicker, setShowDirectTimePicker] = useState(false);
  const [pickerPeriod, setPickerPeriod] = useState('오전');
  const [pickerHour, setPickerHour] = useState('09');
  const [pickerMinute, setPickerMinute] = useState('00');

  const periodRef = useRef<HTMLDivElement>(null);
  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);

  const scrollToValue = (ref: RefObject<HTMLDivElement>, index: number) => {
    if (ref.current) {
      ref.current.scrollTo({
        top: index * 48,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = (ref: RefObject<HTMLDivElement>, values: string[], setter: (val: string) => void) => {
    if (ref.current) {
      const index = Math.round(ref.current.scrollTop / 48);
      if (values[index] && values[index] !== (ref === periodRef ? pickerPeriod : ref === hourRef ? pickerHour : pickerMinute)) {
        setter(values[index]);
      }
    }
  };

  const [showDirectInput, setShowDirectInput] = useState(false);
  const [isChangeMode, setIsChangeMode] = useState(false);
  const [directDate, setDirectDate] = useState('');
  const [directTime, setDirectTime] = useState('오후 02:00');
  const [directLocation, setDirectLocation] = useState('');

  useEffect(() => {
    if (showDirectTimePicker && directTime) {
      const parts = directTime.split(' ');
      if (parts.length === 2) {
        const period = parts[0];
        setPickerPeriod(period);
        const timeParts = parts[1].split(':');
        if (timeParts.length === 2) {
          const hour = timeParts[0];
          const minute = timeParts[1];
          setPickerHour(hour);
          setPickerMinute(minute);

          setTimeout(() => {
            const periods = ['오전', '오후'];
            const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
            const minutes = ['00', '10', '20', '30', '40', '50'];

            scrollToValue(periodRef, periods.indexOf(period));
            scrollToValue(hourRef, hours.indexOf(hour));
            scrollToValue(minuteRef, minutes.indexOf(minute));
          }, 100);
        }
      }
    }
  }, [showDirectTimePicker, directTime]);

  const [showDirectCalendar, setShowDirectCalendar] = useState(false);
  const [showPartnerProfile, setShowPartnerProfile] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewStep, setReviewStep] = useState(1);
  const [reviewData, setReviewData] = useState({
    mannerRating: 5,
    talentTier: '전문가',
    comment: '',
    tags: [] as string[]
  });

  const isFavorited = isInWishlist('jieun');

  const handleFavoriteToggle = () => {
    if (isFavorited) {
      removeFromWishlist('jieun');
    } else {
      addToWishlist({
        id: 'jieun',
        name: partnerInfo.name,
        avatar: partnerInfo.image,
        tier: partnerInfo.tier,
        talent: partnerInfo.haveTalents[0].name,
      });
    }
  };

  const partnerInfo = {
    name: '이지은',
    image: 'https://picsum.photos/seed/user2/400/400',
    responseTime: '평균 30분 이내',
    tier: '전문가',
    tierChar: '👑',
    wantTalents: ['React 개발', 'Next.js', 'TypeScript'],
    haveTalents: [
      { name: '영상 편집', certified: true },
      { name: 'Premiere Pro', certified: false }
    ],
    reviews: [
      { id: 1, user: '김철수', rating: 5, text: '설명이 정말 친절하시고 실무 꿀팁을 많이 알려주셔서 큰 도움이 됐습니다!' },
      { id: 2, user: '이영희', rating: 5, text: '커리큘럼이 탄탄해서 4주 만에 간단한 브이로그 편집은 마스터했어요.' },
      { id: 3, user: '박민수', rating: 5, text: '시간 약속도 잘 지키시고 피드백도 정말 빠르십니다. 강추해요!' },
      { id: 4, user: '최지우', rating: 5, text: '어려운 개념도 쉽게 비유해서 설명해주셔서 이해가 쏙쏙 됐습니다.' },
      { id: 5, user: '정다은', rating: 5, text: '스왑을 통해 제가 몰랐던 분야를 배우는 재미를 알게 해주셨어요.' }
    ]
  };

  const addMessage = (msg: any) => {
    setMessages(prev => [...prev, { id: Date.now(), ...msg }]);
  };

  const confirmSchedule = (date: string, time: string, location: string) => {
    addMessage({
      sender: 'system',
      type: 'schedule_confirmed',
      data: { date, time, location }
    });
    setCurrentSchedule({ date, time, location });
    setIsConfirmed(true);
  };

  const proposeChange = (date: string, time: string, location: string) => {
    addMessage({
      sender: 'me',
      type: 'schedule_proposal',
      data: { date, time, location },
      status: 'pending'
    });
    setCurrentSchedule({ date, time, location });
  };

  const plusMenuItems = [
    { id: 'recent', label: '최근사진', icon: <img src="https://picsum.photos/seed/recent/100/100" className="w-full h-full object-cover rounded-xl" />, color: 'bg-gray-100' },
    { id: 'photo', label: '사진', icon: <div className="bg-green-500 p-3 rounded-2xl text-white"><Sparkles size={24} /></div> },
    { id: 'camera', label: '카메라', icon: <div className="bg-blue-500 p-3 rounded-2xl text-white"><Camera size={24} /></div> },
    { id: 'appointment', label: '약속', icon: <div className="bg-orange-500 p-3 rounded-2xl text-white"><Calendar size={24} /></div> },
    { id: 'location', label: '장소', icon: <div className="bg-purple-500 p-3 rounded-2xl text-white"><MapPin size={24} /></div> },
    { id: 'phrases', label: '자주쓰는문구', icon: <div className="bg-yellow-500 p-3 rounded-2xl text-white"><MessageSquareText size={24} /></div> },
  ];

  const handlePlusMenuClick = (id: string) => {
    setShowPlusMenu(false);
    if (id === 'appointment') {
      setIsChangeMode(true);
      setShowConfirmModal(true);
    }
    if (id === 'location') setShowLocationShare(true);
    if (id === 'phrases') setShowPhrases(true);
  };

  return (
    <div className={cn(
      "h-screen flex flex-col max-w-lg mx-auto relative overflow-hidden transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className={cn(
        "flex items-center justify-between px-5 py-4 border-b sticky top-0 z-10 backdrop-blur-lg",
        theme === 'dark' ? 'bg-black/80 border-white/10' : 'bg-white/80 border-gray-100'
      )}>
        <div className="flex items-center gap-4">
          <button onClick={() => bookingRequest ? navigate('/', { replace: true }) : navigate(-1)}><ArrowLeft size={24} /></button>
          <div 
            className="flex items-center gap-3 cursor-pointer active:opacity-70 transition-opacity"
            onClick={() => setShowPartnerProfile(true)}
          >
            <img src={partnerInfo.image} className="w-10 h-10 rounded-xl" referrerPolicy="no-referrer" />
            <div>
              <h2 className="font-bold">{partnerInfo.name}</h2>
              <span className="text-[10px] text-green-500 font-bold">● 온라인</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isConfirmed && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setShowReviewModal(true)}
              className="px-3 py-1.5 rounded-lg bg-primary text-black text-[10px] font-black shadow-lg shadow-primary/20 active:scale-95 transition-all"
            >
              품앗이 완료
            </motion.button>
          )}
          <button 
            onClick={() => setShowCopilot(!showCopilot)}
            className={cn(
              "p-2 rounded-xl transition-all",
              showCopilot ? "bg-primary text-black" : (theme === 'dark' ? "bg-surface text-text-muted" : "bg-gray-100 text-gray-400")
            )}
          >
            <Sparkles size={20} />
          </button>
        </div>
      </header>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-5 space-y-6 no-scrollbar scroll-smooth"
        onClick={() => setShowPlusMenu(false)}
      >
        <div className="flex justify-center">
          <Badge variant="outline">2026년 4월 8일</Badge>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "p-5 rounded-3xl border",
            theme === 'dark' ? "bg-primary/10 border-primary/20" : "bg-primary/5 border-primary/10"
          )}
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={18} className="text-primary" />
            <h3 className="font-bold">AI 맞춤형 커리큘럼이 도착했어요!</h3>
          </div>
          <p className="text-sm text-text-muted mb-4">두 분의 경력과 스킬을 분석해 4주 로드맵을 짰습니다.</p>
          <button
            onClick={() => setShowCurriculum(true)}
            className={cn(
              "w-full py-3 rounded-2xl font-bold text-sm shadow-sm active:scale-95 transition-all",
              theme === 'dark' ? "bg-white text-black" : "bg-black text-white"
            )}
          >
            커리큘럼 확인하기
          </button>
        </motion.div>

        {messages.map((msg) => (
          <div key={msg.id}>
            {msg.type === 'text' && (
              <div className={cn("flex gap-3", msg.sender === 'me' ? "justify-end" : "")}>
                {msg.sender === 'other' && (
                  <img 
                    src={partnerInfo.image} 
                    className="w-8 h-8 rounded-lg self-end cursor-pointer hover:opacity-80 transition-opacity" 
                    referrerPolicy="no-referrer" 
                    onClick={() => setShowPartnerProfile(true)}
                  />
                )}
                <div className={cn(
                  "p-4 rounded-2xl max-w-[80%]",
                  msg.sender === 'me' 
                    ? "bg-primary text-black rounded-br-none" 
                    : (theme === 'dark' ? "bg-surface rounded-bl-none" : "bg-gray-100 rounded-bl-none")
                )}>
                  <p className="text-sm font-medium">{msg.text}</p>
                </div>
              </div>
            )}

            {msg.type === 'request_rejected' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex justify-center my-4"
              >
                <div className={cn(
                  "w-full max-w-[280px] p-5 rounded-3xl border-2 border-red-500/30 bg-red-500/5 relative overflow-hidden",
                  theme === 'dark' ? "bg-black" : "bg-white"
                )}>
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <X size={40} className="text-red-500" />
                  </div>
                  <div className="flex items-center gap-2 mb-4 text-red-500">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                      <X size={16} />
                    </div>
                    <span className="font-black text-sm">신청을 거절하였습니다</span>
                  </div>
                  <p className="text-xs font-bold mb-4">상대방의 약속 신청을 거절하였습니다</p>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-text-muted">장소</span>
                      <span className="font-bold">{msg.data.location}</span>
                    </div>
                  </div>
                  <div className="text-center py-2 border-t border-white/5">
                    <span className="text-[10px] font-bold text-red-500">거절됨</span>
                  </div>
                </div>
              </motion.div>
            )}

            {msg.type === 'review_completed' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex justify-center my-4"
              >
                <div className={cn(
                  "w-full max-w-[280px] p-5 rounded-3xl border-2 border-primary/30 bg-primary/5 relative overflow-hidden",
                  theme === 'dark' ? "bg-black" : "bg-white"
                )}>
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Star size={40} className="text-primary" />
                  </div>
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check size={16} />
                    </div>
                    <span className="font-black text-sm">리뷰가 완료되었습니다!</span>
                  </div>
                  <p className="text-[10px] text-text-muted text-center">작성해주신 소중한 후기가<br />상대방의 프로필에 반영되었습니다.</p>
                </div>
              </motion.div>
            )}

            {msg.type === 'schedule_confirmed' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex justify-center my-4"
              >
                <div className={cn(
                  "w-full max-w-[280px] p-5 rounded-3xl border-2 border-primary/30 bg-primary/5 relative overflow-hidden",
                  theme === 'dark' ? "bg-black" : "bg-white"
                )}>
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Check size={40} className="text-primary" />
                  </div>
                  <div className="flex items-center gap-2 mb-4 text-primary">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Calendar size={16} />
                    </div>
                    <span className="font-black text-sm">일정이 확인되었습니다</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-muted">날짜</span>
                      <span className="font-bold">{msg.data.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">시간</span>
                      <span className="font-bold">{msg.data.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">장소</span>
                      <span className="font-bold">{msg.data.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {msg.type === 'schedule_rejected' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex justify-center my-4"
              >
                <div className={cn(
                  "w-full max-w-[280px] p-5 rounded-3xl border-2 border-red-500/30 bg-red-500/5 relative overflow-hidden",
                  theme === 'dark' ? "bg-black" : "bg-white"
                )}>
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <X size={40} className="text-red-500" />
                  </div>
                  <div className="flex items-center gap-2 mb-4 text-red-500">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                      <Calendar size={16} />
                    </div>
                    <span className="font-black text-sm">일정 변경을 거절하였습니다</span>
                  </div>
                  <div className="space-y-2 text-sm opacity-60">
                    <div className="flex justify-between">
                      <span className="text-text-muted">날짜</span>
                      <span className="font-bold">{msg.data.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">시간</span>
                      <span className="font-bold">{msg.data.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">장소</span>
                      <span className="font-bold">{msg.data.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {msg.type === 'schedule_proposal' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center my-4"
              >
                <div className={cn(
                  "w-full max-w-[280px] p-5 rounded-3xl border-2 border-secondary/30 bg-secondary/5",
                  theme === 'dark' ? "bg-black" : "bg-white"
                )}>
                  <div className="flex items-center gap-2 mb-4 text-secondary">
                    <RefreshCw size={18} />
                    <span className="font-black text-sm">일정 변경 제안</span>
                  </div>
                  <p className="text-xs font-bold mb-4">정태우님께서 일정을 변경하고자 합니다</p>
                  <div className="space-y-2 text-sm mb-6">
                    <div className="flex justify-between">
                      <span className="text-text-muted">날짜</span>
                      <span className="font-bold">{msg.data.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">시간</span>
                      <span className="font-bold">{msg.data.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">장소</span>
                      <span className="font-bold">{msg.data.location}</span>
                    </div>
                  </div>
                  {msg.status === 'pending' ? (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          const newMessages = [...messages];
                          const idx = newMessages.findIndex(m => m.id === msg.id);
                          newMessages[idx].status = 'rejected';
                          setMessages(newMessages);
                          addMessage({ 
                            sender: 'system', 
                            type: 'schedule_rejected', 
                            data: { date: msg.data.date, time: msg.data.time, location: msg.data.location } 
                          });
                        }}
                        className="flex-1 py-2 rounded-xl bg-white/5 text-[10px] font-bold"
                      >
                        거절
                      </button>
                      <button 
                        onClick={() => {
                          const newMessages = [...messages];
                          const idx = newMessages.findIndex(m => m.id === msg.id);
                          newMessages[idx].status = 'accepted';
                          setMessages(newMessages);
                          confirmSchedule(msg.data.date, msg.data.time, msg.data.location);
                        }}
                        className="flex-1 py-2 rounded-xl bg-primary text-black text-[10px] font-bold"
                      >
                        허용
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-2 border-t border-white/5">
                      <span className="text-[10px] font-bold text-text-muted">
                        {msg.status === 'accepted' ? '승인된 제안입니다' : '거절된 제안입니다'}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
            {msg.type === 'schedule_canceled' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex justify-center my-4"
              >
                <div className={cn(
                  "w-full max-w-[280px] p-5 rounded-3xl border-2 border-red-500/30 bg-red-500/5 relative overflow-hidden",
                  theme === 'dark' ? "bg-black" : "bg-white"
                )}>
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Trash2 size={40} className="text-red-500" />
                  </div>
                  <div className="flex items-center gap-2 mb-4 text-red-500">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                      <Trash2 size={16} />
                    </div>
                    <span className="font-black text-sm">일정이 취소되었습니다</span>
                  </div>
                  <p className="text-xs font-bold mb-4">정태우님이 일정을 취소하였습니다</p>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-text-muted">날짜</span>
                      <span className="font-bold">{msg.data.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">시간</span>
                      <span className="font-bold">{msg.data.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">장소</span>
                      <span className="font-bold">{msg.data.location}</span>
                    </div>
                  </div>
                  <div className="text-center py-2 border-t border-white/5">
                    <span className="text-[10px] font-bold text-red-500">취소하였습니다</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        ))}

        {bookingRequest && !hasActedOnBooking && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="toss-card border-primary/30 bg-primary/5 p-6"
          >
            <div className="flex items-center gap-2 mb-4 text-primary">
              <Calendar size={18} />
              <h3 className="font-bold">약속 신청서가 도착했습니다</h3>
            </div>
            
            <div className="space-y-4 mb-6">
              <div>
                <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">배우고 싶은 재능</p>
                <div className="flex flex-wrap gap-1">
                  {bookingRequest.learn.map((t: string) => <Badge key={t} variant="primary">{t}</Badge>)}
                </div>
              </div>
              {bookingRequest.give && (
                <div>
                  <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">알려줄 수 있는 재능</p>
                  <div className="flex flex-wrap gap-1">
                    {bookingRequest.give.map((t: string) => <Badge key={t} variant="purple">{t}</Badge>)}
                  </div>
                </div>
              )}
              <div>
                <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">희망 장소</p>
                <Badge variant="outline">{bookingRequest.location}</Badge>
              </div>
              <div>
                <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">희망 시간대</p>
                <div className="space-y-1">
                  {bookingRequest.slots.map((slot: any, i: number) => (
                    <p key={i} className="text-xs font-medium">
                      {i+1}. {slot.dateAny ? "날짜 상관없음" : slot.date}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => {
                  addMessage({
                    sender: 'system',
                    type: 'request_rejected',
                    data: {
                      title: '약속 신청을 거절하였습니다',
                      location: bookingRequest.location
                    }
                  });
                  setHasActedOnBooking(true);
                }}
                className="flex-1 py-3 rounded-xl bg-white/5 text-xs font-bold"
              >
                거절하기
              </button>
              <button 
                onClick={() => {
                  confirmSchedule('4월 10일', '14:00', bookingRequest.location);
                  setHasActedOnBooking(true);
                }}
                className="flex-1 py-3 rounded-xl bg-primary text-black text-xs font-bold"
              >
                승인하기
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <div className={cn(
        "p-5 pb-safe-bottom border-t space-y-4",
        theme === 'dark' ? "border-white/10" : "border-gray-100"
      )}>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowPlusMenu(!showPlusMenu)}
            className={cn(
              "p-2 rounded-full transition-all active:scale-90",
              showPlusMenu ? "bg-primary text-black" : (theme === 'dark' ? "bg-surface text-text-muted" : "bg-gray-100 text-gray-400")
            )}
          >
            <PlusCircle size={24} />
          </button>
          <div className={cn(
            "flex-1 flex gap-3 p-2 rounded-2xl",
            theme === 'dark' ? "bg-surface" : "bg-gray-100"
          )}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="메시지를 입력하세요"
              className="flex-1 bg-transparent px-3 py-2 font-medium focus:outline-none"
            />
            <button 
              disabled={!inputText.trim()}
              onClick={() => {
                addMessage({ sender: 'me', text: inputText, type: 'text' });
                setInputText('');
              }}
              className={cn(
                "p-2 rounded-xl transition-all active:scale-90",
                inputText.trim() ? "bg-primary text-black" : "bg-gray-500/20 text-gray-500"
              )}
            >
              <Send size={20} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showPlusMenu && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="grid grid-cols-4 gap-4 pt-4"
            >
              {plusMenuItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => handlePlusMenuClick(item.id)}
                  className="flex flex-col items-center gap-2"
                >
                  <div className={cn("w-14 h-14 flex items-center justify-center rounded-2xl overflow-hidden", item.color || "bg-surface")}>
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold text-text-muted">{item.label}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Location Share Modal */}
      <AnimatePresence>
        {showLocationShare && (
          <div className="fixed inset-0 z-[200] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLocationShare(false)}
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
              <h2 className="text-xl font-bold mb-6">장소 공유</h2>
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
                <input
                  type="text"
                  placeholder="장소 검색 (예: 역삼역)"
                  className={cn(
                    "w-full py-4 pl-12 pr-6 rounded-2xl font-bold focus:outline-none",
                    theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                  )}
                />
              </div>
              <div className="space-y-3">
                {['역삼역 2호선', '강남역 2호선', '선릉역 2호선'].map(loc => (
                  <button
                    key={loc}
                    onClick={() => setShowLocationShare(false)}
                    className="w-full p-4 rounded-2xl bg-surface-hover text-left font-bold flex items-center gap-3"
                  >
                    <MapPin size={18} className="text-primary" />
                    <span>{loc}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Phrases Modal */}
      <AnimatePresence>
        {showPhrases && (
          <div className="fixed inset-0 z-[200] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPhrases(false)}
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
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">자주 쓰는 문구</h2>
                <button 
                  onClick={() => setShowEditPhrase(!showEditPhrase)}
                  className="text-primary font-bold text-sm"
                >
                  {showEditPhrase ? "완료" : "편집"}
                </button>
              </div>
              <div className="space-y-3">
                {phrases.map((phrase, index) => (
                  <div key={index} className="flex gap-2">
                    <button
                      onClick={() => {
                        if (showEditPhrase) {
                          setEditingPhraseIndex(index);
                          setNewPhrase(phrase);
                        } else {
                          // Send phrase logic
                          setShowPhrases(false);
                        }
                      }}
                      className={cn(
                        "flex-1 p-4 rounded-2xl text-left font-bold transition-all",
                        theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                      )}
                    >
                      {phrase}
                    </button>
                    {showEditPhrase && (
                      <button 
                        onClick={() => setPhrases(phrases.filter((_, i) => i !== index))}
                        className="p-4 rounded-2xl bg-red-500/10 text-red-500"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                ))}
                {!showEditPhrase && (
                  <button 
                    onClick={() => setShowAddPhrase(true)}
                    className="w-full p-4 rounded-2xl border-2 border-dashed border-text-muted/20 text-text-muted font-bold flex items-center justify-center gap-2"
                  >
                    <PlusCircle size={18} />
                    <span>문구 추가하기</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add/Edit Phrase Dialog */}
      <AnimatePresence>
        {(showAddPhrase || editingPhraseIndex !== null) && (
          <div className="fixed inset-0 z-[210] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={cn(
                "relative w-full max-w-sm p-6 rounded-[32px] shadow-2xl",
                theme === 'dark' ? 'bg-surface' : 'bg-white'
              )}
            >
              <h3 className="text-lg font-bold mb-4">
                {editingPhraseIndex !== null ? "문구 수정" : "문구 추가"}
              </h3>
              <textarea
                value={newPhrase}
                onChange={(e) => setNewPhrase(e.target.value)}
                placeholder="문구를 입력하세요"
                className={cn(
                  "w-full h-32 p-4 rounded-2xl font-medium focus:outline-none mb-6",
                  theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                )}
              />
              <div className="flex gap-3">
                <button 
                  onClick={() => { setShowAddPhrase(false); setEditingPhraseIndex(null); setNewPhrase(''); }}
                  className="flex-1 py-4 rounded-2xl font-bold bg-white/5"
                >
                  취소
                </button>
                <button 
                  onClick={() => {
                    if (editingPhraseIndex !== null) {
                      const newPhrases = [...phrases];
                      newPhrases[editingPhraseIndex] = newPhrase;
                      setPhrases(newPhrases);
                    } else {
                      setPhrases([...phrases, newPhrase]);
                    }
                    setShowAddPhrase(false);
                    setEditingPhraseIndex(null);
                    setNewPhrase('');
                  }}
                  className="flex-1 py-4 rounded-2xl font-bold bg-primary text-black"
                >
                  저장
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Direct Input Modal */}
      <AnimatePresence>
        {showDirectInput && (
          <div className="fixed inset-0 z-[200] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDirectInput(false)}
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
              <h2 className="text-xl font-bold mb-8">일정 직접 입력</h2>
              
              <div className="space-y-4 mb-8">
                <button 
                  onClick={() => setShowDirectCalendar(true)}
                  className={cn(
                    "w-full p-5 rounded-2xl flex items-center justify-between font-bold",
                    theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Calendar size={20} className="text-text-muted" />
                    <span>{directDate || "날짜 선택"}</span>
                  </div>
                  <ChevronRight size={20} />
                </button>

                <button 
                  onClick={() => setShowDirectTimePicker(true)}
                  className={cn(
                    "w-full p-5 rounded-2xl flex items-center justify-between font-bold",
                    theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Clock size={20} className="text-text-muted" />
                    <span>{directTime || "시간 선택"}</span>
                  </div>
                  <ChevronRight size={20} />
                </button>

                <div className={cn(
                  "w-full p-5 rounded-2xl flex items-center gap-3 font-bold",
                  theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                )}>
                  <MapPin size={20} className="text-text-muted" />
                  <input 
                    type="text" 
                    placeholder="장소 입력"
                    value={directLocation}
                    onChange={(e) => setDirectLocation(e.target.value)}
                    className="bg-transparent focus:outline-none flex-1"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowDirectInput(false)}
                  className="flex-1 py-4 rounded-2xl font-bold bg-white/5"
                >
                  취소
                </button>
                <button 
                  onClick={() => {
                    if (isChangeMode) {
                      proposeChange(directDate || '4월 10일', directTime, directLocation || '강남역');
                    } else {
                      confirmSchedule(directDate || '4월 10일', directTime, directLocation || '강남역');
                    }
                    setShowDirectInput(false);
                  }}
                  className="flex-1 py-4 rounded-2xl font-bold bg-primary text-black"
                >
                  {isChangeMode ? "제안하기" : "확정하기"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Direct Calendar Modal */}
      <AnimatePresence>
        {showDirectCalendar && (
          <div className="fixed inset-0 z-[210] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDirectCalendar(false)}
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
              <h2 className="text-xl font-bold mb-8 text-center">날짜 선택</h2>
              <div className="grid grid-cols-7 gap-2">
                {['일', '월', '화', '수', '목', '금', '토'].map(d => (
                  <span key={d} className="text-center text-[10px] font-bold text-text-muted uppercase">{d}</span>
                ))}
                {Array.from({ length: 30 }, (_, i) => i + 1).map(d => {
                  const dateStr = `2026-04-${d.toString().padStart(2, '0')}`;
                  const isSelected = directDate === dateStr;
                  return (
                    <button
                      key={d}
                      onClick={() => {
                        setDirectDate(dateStr);
                        setShowDirectCalendar(false);
                      }}
                      className={cn(
                        "aspect-square rounded-xl flex items-center justify-center font-bold text-sm transition-all",
                        isSelected ? "bg-primary text-black" : "hover:bg-white/5"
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

      {/* Confirm Schedule Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirmModal(false)}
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
              <div className="flex items-center gap-2 mb-6">
                <Sparkles size={20} className="text-primary" />
                <h2 className="text-xl font-bold">
                  {isConfirmed ? "현재 약속 정보" : "AI 일정 분석 및 추천"}
                </h2>
              </div>

              <div className="space-y-6 mb-8">
                <div className={cn(
                  "p-5 rounded-3xl border",
                  isConfirmed ? "bg-primary/10 border-primary/30" : "bg-primary/5 border-primary/20"
                )}>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[10px] text-text-muted uppercase tracking-widest">
                      {isConfirmed ? "확정된 일정" : "대화 기반 추천 일정"}
                    </p>
                    {isChangeMode && !isConfirmed && (
                      <Badge variant="secondary" className="text-[10px]">승인 대기 중</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-lg">{currentSchedule.date}</p>
                      <p className="text-sm text-primary font-bold">{currentSchedule.time}</p>
                    </div>
                    {!isConfirmed && <Badge variant="primary">추천</Badge>}
                  </div>
                  <p className="text-xs text-text-muted mt-3">
                    {isConfirmed 
                      ? "두 분이 합의하여 확정된 약속입니다." 
                      : "\"마포 청년나루에서 2시에 뵐까요?\" 대화를 바탕으로 분석했습니다."}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] text-text-muted uppercase tracking-widest font-bold">
                    {isConfirmed ? "일정 변경하기" : "다른 시간 선택하기"}
                  </p>
                  <button 
                    onClick={() => {
                      setShowConfirmModal(false);
                      setShowDirectInput(true);
                      setIsChangeMode(true);
                    }}
                    className="w-full p-4 rounded-2xl bg-white/5 text-left text-sm font-bold flex items-center justify-between"
                  >
                    <span>다른 날짜 선택하기</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 py-4 rounded-2xl font-bold bg-white/5"
                >
                  취소
                </button>
                <button 
                  onClick={() => {
                    if (isChangeMode) {
                      proposeChange('4월 10일', '14:00', '마포 청년나루');
                    } else {
                      confirmSchedule('4월 10일', '14:00', '마포 청년나루');
                    }
                    setShowConfirmModal(false);
                  }}
                  className="flex-1 py-4 rounded-2xl font-bold bg-primary text-black"
                >
                  {isChangeMode ? "제안하기" : "일정 확정하기"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCopilot && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="absolute top-20 right-4 w-64 bg-black/90 text-white p-4 rounded-2xl z-30 shadow-2xl backdrop-blur-md border border-white/10"
          >
            <div className="flex items-center gap-2 mb-3 text-primary">
              <Sparkles size={16} />
              <span className="text-xs font-black">SWAP COPILOT</span>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] text-gray-400 mb-1 uppercase font-bold">실시간 용어 해설</p>
                <p className="text-xs font-bold text-primary">Next.js App Router</p>
                <p className="text-[10px] text-gray-300">파일 시스템 기반 라우팅으로, 서버 컴포넌트를 활용해 성능을 최적화하는 최신 방식입니다.</p>
              </div>
              <div className="pt-3 border-t border-white/10">
                <p className="text-[10px] text-gray-400 mb-1 uppercase font-bold">대화 요약</p>
                <ul className="text-[10px] text-gray-300 list-disc pl-3 space-y-1">
                  <li>마포 청년나루에서 2시 만남 제안</li>
                  <li>영상 편집 기초 실습 예정</li>
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Direct Time Picker Modal */}
      <AnimatePresence>
        {showDirectTimePicker && (
          <div className="fixed inset-0 z-[210] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDirectTimePicker(false)}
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
              <h2 className="text-xl font-bold mb-8 text-center">시간 선택</h2>
              
              <div className="relative h-48 flex items-center justify-center mb-8 overflow-hidden">
                {/* Selection Highlight */}
                <div className="absolute inset-x-0 h-12 border-y border-primary/30 pointer-events-none" />
                
                <div className="flex w-full h-full">
                  {/* Period Picker */}
                  <div 
                    ref={periodRef}
                    onScroll={() => handleScroll(periodRef, ['오전', '오후'], setPickerPeriod)}
                    className="flex-1 overflow-y-auto no-scrollbar snap-y snap-mandatory py-16"
                  >
                    {['오전', '오후'].map((p, i) => (
                      <div 
                        key={p}
                        onClick={() => {
                          setPickerPeriod(p);
                          scrollToValue(periodRef, i);
                        }}
                        className={cn(
                          "h-12 flex items-center justify-center snap-center cursor-pointer transition-all",
                          pickerPeriod === p ? "text-primary font-black text-lg" : "text-text-muted/40 text-sm"
                        )}
                      >
                        {p}
                      </div>
                    ))}
                  </div>

                  {/* Hour Picker */}
                  <div 
                    ref={hourRef}
                    onScroll={() => handleScroll(hourRef, Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0')), setPickerHour)}
                    className="flex-1 overflow-y-auto no-scrollbar snap-y snap-mandatory py-16"
                  >
                    {Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0')).map((h, i) => (
                      <div 
                        key={h}
                        onClick={() => {
                          setPickerHour(h);
                          scrollToValue(hourRef, i);
                        }}
                        className={cn(
                          "h-12 flex items-center justify-center snap-center cursor-pointer transition-all",
                          pickerHour === h ? "text-primary font-black text-lg" : "text-text-muted/40 text-sm"
                        )}
                      >
                        {h}
                      </div>
                    ))}
                  </div>

                  {/* Minute Picker */}
                  <div 
                    ref={minuteRef}
                    onScroll={() => handleScroll(minuteRef, ['00', '10', '20', '30', '40', '50'], setPickerMinute)}
                    className="flex-1 overflow-y-auto no-scrollbar snap-y snap-mandatory py-16"
                  >
                    {['00', '10', '20', '30', '40', '50'].map((m, i) => (
                      <div 
                        key={m}
                        onClick={() => {
                          setPickerMinute(m);
                          scrollToValue(minuteRef, i);
                        }}
                        className={cn(
                          "h-12 flex items-center justify-center snap-center cursor-pointer transition-all",
                          pickerMinute === m ? "text-primary font-black text-lg" : "text-text-muted/40 text-sm"
                        )}
                      >
                        {m}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowDirectTimePicker(false)}
                  className="flex-1 py-4 rounded-2xl font-bold bg-white/5"
                >
                  취소
                </button>
                <button 
                  onClick={() => {
                    setDirectTime(`${pickerPeriod} ${pickerHour}:${pickerMinute}`);
                    setShowDirectTimePicker(false);
                  }}
                  className="flex-1 py-4 rounded-2xl font-bold bg-primary text-black"
                >
                  확인
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Partner Profile Modal */}
      <AnimatePresence>
        {showPartnerProfile && (
          <div className="fixed inset-0 z-[300] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPartnerProfile(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={cn(
                "relative w-full max-w-lg rounded-t-[40px] max-h-[90vh] overflow-y-auto no-scrollbar shadow-2xl",
                theme === 'dark' ? 'bg-[#121212]' : 'bg-white'
              )}
            >
              <div className="sticky top-0 z-10 p-6 flex justify-between items-center bg-inherit/80 backdrop-blur-md">
                <div className="w-12 h-1.5 bg-text-muted/20 rounded-full absolute top-3 left-1/2 -translate-x-1/2" />
                <div className="w-10" />
                <h2 className="text-lg font-bold">프로필 상세</h2>
                <button 
                  onClick={() => setShowPartnerProfile(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="px-6 pb-12 space-y-8">
                {/* Profile Header */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <img 
                      src={partnerInfo.image} 
                      className="w-32 h-32 rounded-[40px] object-cover shadow-2xl border-4 border-white/5" 
                      referrerPolicy="no-referrer"
                    />
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFavoriteToggle();
                      }}
                      className={cn(
                        "absolute -bottom-2 -right-2 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all active:scale-90",
                        isFavorited ? "bg-primary text-black" : "bg-surface text-text-muted border border-white/10"
                      )}
                    >
                      <Star size={24} fill={isFavorited ? "currentColor" : "none"} />
                    </button>
                  </div>
                  <h3 className="text-2xl font-black mb-1">{partnerInfo.name}</h3>
                  <div className="flex items-center gap-2 text-primary font-bold text-sm">
                    <span className="text-xl">{partnerInfo.tierChar}</span>
                    <span>{partnerInfo.tier}</span>
                  </div>
                </div>

                {/* Response Time */}
                <div className="bg-white/5 rounded-3xl p-5 flex items-center gap-4 border border-white/10">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted mb-0.5">평균 응답 시간</p>
                    <p className="font-bold">{partnerInfo.responseTime}</p>
                  </div>
                </div>

                {/* Talents Ji-eun Has */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 px-1">
                    <Award size={18} className="text-primary" />
                    <h4 className="font-bold text-sm uppercase tracking-widest">{partnerInfo.name}님이 가지고 있는 재능</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {partnerInfo.haveTalents.map(talent => (
                      <div 
                        key={talent.name}
                        className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl"
                      >
                        <span className="text-sm font-bold">{talent.name}</span>
                        {talent.certified && (
                          <div className="bg-primary p-0.5 rounded-full">
                            <ShieldCheck size={10} className="text-black" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reviews */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <Quote size={18} className="text-primary" />
                      <h4 className="font-bold text-sm uppercase tracking-widest">후기</h4>
                    </div>
                    <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-1 rounded-lg border border-primary/20">TOP 5</span>
                  </div>
                  <div className="space-y-3">
                    {partnerInfo.reviews.map(review => (
                      <div key={review.id} className="bg-white/5 rounded-[32px] p-5 border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-sm">{review.user}님</span>
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} size={10} fill={i < review.rating ? "#FFD700" : "none"} stroke={i < review.rating ? "#FFD700" : "currentColor"} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-white/60 leading-relaxed">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => setShowPartnerProfile(false)}
                  className="w-full py-5 rounded-[32px] bg-primary text-black font-black text-lg shadow-xl shadow-primary/20 active:scale-[0.98] transition-all"
                >
                  확인
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Review Modal */}
      <AnimatePresence>
        {showReviewModal && (
          <div className="fixed inset-0 z-[400] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowReviewModal(false);
                setReviewStep(1);
              }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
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
              
              {reviewStep === 1 && (
                <div className="space-y-8">
                  <div className="text-center">
                    <h2 className="text-2xl font-black mb-2">{partnerInfo.name}님과의 만남은 어땠나요?</h2>
                    <p className="text-text-muted text-sm">만남의 매너 점수를 알려주세요!</p>
                  </div>
                  
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button 
                        key={star}
                        onClick={() => setReviewData({ ...reviewData, mannerRating: star })}
                        className="transition-transform active:scale-90"
                      >
                        <Star 
                          size={40} 
                          fill={star <= reviewData.mannerRating ? COLORS.primary : "none"} 
                          stroke={star <= reviewData.mannerRating ? COLORS.primary : "currentColor"} 
                          className={star <= reviewData.mannerRating ? "drop-shadow-[0_0_8px_rgba(203,255,0,0.5)]" : "text-text-muted/30"}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center">
                    {['친절해요', '시간을 잘 지켜요', '설명이 명쾌해요', '준비물이 철저해요', '또 만나고 싶어요'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => {
                          const newTags = reviewData.tags.includes(tag)
                            ? reviewData.tags.filter(t => t !== tag)
                            : [...reviewData.tags, tag];
                          setReviewData({ ...reviewData, tags: newTags });
                        }}
                        className={cn(
                          "px-4 py-2 rounded-full text-xs font-bold transition-all border",
                          reviewData.tags.includes(tag)
                            ? "bg-primary border-primary text-black"
                            : "bg-white/5 border-white/10 text-text-muted"
                        )}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  <button 
                    onClick={() => setReviewStep(2)}
                    className="w-full py-5 rounded-[24px] bg-primary text-black font-black text-lg shadow-xl shadow-primary/20"
                  >
                    다음
                  </button>
                </div>
              )}

              {reviewStep === 2 && (
                <div className="space-y-8">
                  <div className="text-center">
                    <h2 className="text-2xl font-black mb-2">{partnerInfo.name}님의 재능 실력은?</h2>
                    <p className="text-text-muted text-sm">직접 경험해본 재능 티어를 선택해주세요!</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {['초보', '중수', '고수', '전문가'].map(tier => (
                      <button
                        key={tier}
                        onClick={() => setReviewData({ ...reviewData, talentTier: tier })}
                        className={cn(
                          "p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-2",
                          reviewData.talentTier === tier
                            ? "bg-primary/10 border-primary text-primary"
                            : "bg-white/5 border-white/10 text-text-muted"
                        )}
                      >
                        <span className="text-2xl">{tier === '초보' ? '🌱' : tier === '중수' ? '🌿' : tier === '고수' ? '🌳' : '👑'}</span>
                        <span className="font-black">{tier}</span>
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => setReviewStep(1)}
                      className="flex-1 py-5 rounded-[24px] bg-white/5 font-bold"
                    >
                      이전
                    </button>
                    <button 
                      onClick={() => setReviewStep(3)}
                      className="flex-2 py-5 rounded-[24px] bg-primary text-black font-black text-lg shadow-xl shadow-primary/20"
                    >
                      다음
                    </button>
                  </div>
                </div>
              )}

              {reviewStep === 3 && (
                <div className="space-y-8">
                  <div className="text-center">
                    <h2 className="text-2xl font-black mb-2">따뜻한 후기를 남겨주세요</h2>
                    <p className="text-text-muted text-sm">작성해주신 후기는 상대방의 프로필에 공개됩니다.</p>
                  </div>

                  <div className={cn(
                    "p-6 rounded-[32px] border",
                    theme === 'dark' ? "bg-white/5 border-white/10" : "bg-gray-50 border-gray-100"
                  )}>
                    <textarea 
                      placeholder="만남은 어떠셨나요? 자유롭게 남겨주세요."
                      value={reviewData.comment}
                      onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                      className="w-full h-32 bg-transparent focus:outline-none resize-none font-medium text-sm"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => setReviewStep(2)}
                      className="flex-1 py-5 rounded-[24px] bg-white/5 font-bold"
                    >
                      이전
                    </button>
                    <button 
                      onClick={() => {
                        addMessage({
                          sender: 'system',
                          type: 'review_completed',
                          text: '리뷰가 성공적으로 등록되었습니다!'
                        });
                        setShowReviewModal(false);
                        setReviewStep(1);
                        setIsConfirmed(false); // Reset confirmed state after completion
                      }}
                      className="flex-2 py-5 rounded-[24px] bg-primary text-black font-black text-lg shadow-xl shadow-primary/20"
                    >
                      완료
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
