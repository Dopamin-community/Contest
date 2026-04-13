import React, { useState } from 'react';
import { MOCK_POSTS } from '../constants';
import TalentCard from '../components/TalentCard';
import { 
  Bell, Search, MessageCircle, X, MapPin, ShieldCheck, ArrowRight, Star, Award, 
  Briefcase, GraduationCap, Heart, Calendar, MessageSquare, Plus, ChevronDown, Menu, Camera, Check 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TalentPost } from '../types';
import Badge from '../components/Badge';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';

export default function Home() {
  const [showTierInfo, setShowTierInfo] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [myNeighborhoods, setMyNeighborhoods] = useState(['서교동', '망원동']);
  const [currentLocation, setCurrentLocation] = useState('서교동');
  const [showConfirm, setShowConfirm] = useState<string | null>(null);
  const [locationSearch, setLocationSearch] = useState('');
  const [showFabMenu, setShowFabMenu] = useState(false);
  const [showWriteModal, setShowWriteModal] = useState(false);
  const [writeStep, setWriteStep] = useState(1);
  const [writeType, setWriteType] = useState<'learn' | 'share'>('learn');
  const [writeData, setWriteData] = useState({
    category: '',
    searchPerson: '',
    title: '',
    location: '',
    contact: '',
    noCall: false,
    reason: '',
    agreed: false
  });

  const formatPhoneNumber = (val: string) => {
    const nums = val.replace(/[^0-9]/g, '');
    if (nums.length <= 3) return nums;
    if (nums.length <= 7) return `${nums.slice(0, 3)}-${nums.slice(3)}`;
    return `${nums.slice(0, 3)}-${nums.slice(3, 7)}-${nums.slice(7, 11)}`;
  };

  const navigate = useNavigate();
  const { theme } = useTheme();

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredPosts = selectedCategory === '전체' 
    ? MOCK_POSTS 
    : MOCK_POSTS.filter(post => post.category === selectedCategory);

  const tiers = [
    { name: '초보', char: '🐣', desc: '미숙해요. 이제 막 시작한 단계예요!', color: 'bg-gray-500/10 text-gray-400' },
    { name: '중수', char: '🐥', desc: '어느정도 해요. 기본기는 확실합니다!', color: 'bg-blue-500/10 text-blue-400' },
    { name: '고수', char: '🦅', desc: '회사 다니시는 거 같음. 실무 능력이 뛰어나요!', color: 'bg-purple-500/10 text-purple-400' },
    { name: '전문가', char: '👑', desc: '바로 혼자서 창업 가능! 마스터 단계입니다.', color: 'bg-primary/10 text-primary' },
  ];

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  return (
    <div className={cn(
      "pb-24 px-5 pt-6 max-w-lg mx-auto min-h-screen transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className={cn(
        "flex justify-between items-center mb-4 sticky top-0 z-50 py-2 transition-colors duration-300",
        theme === 'dark' ? 'bg-black/80 backdrop-blur-md' : 'bg-white/80 backdrop-blur-md'
      )}>
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold">{currentLocation}</h1>
          <button onClick={() => setShowLocationModal(true)} className="text-text-muted">
            <ArrowRight size={20} className="rotate-90" />
          </button>
        </div>
        <div className="flex gap-4">
          <button onClick={() => navigate('/search')}><Search size={24} /></button>
          <button onClick={() => navigate('/notifications')}><Bell size={24} /></button>
        </div>
      </header>

      <section className="mb-4">
        <div 
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="flex gap-2 overflow-x-auto pb-4 no-scrollbar flex-nowrap touch-pan-x -mx-5 px-5 select-none active:cursor-grabbing cursor-grab"
        >
          {['전체', '스포츠', '음악', '자기개발', '영상편집', '부동산', '디자인', '프로그래밍', '외국어', '요리'].map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all flex-shrink-0",
                selectedCategory === cat 
                  ? 'bg-primary text-black' 
                  : theme === 'dark' ? 'bg-surface text-text-muted border border-white/5' : 'bg-gray-100 text-gray-500'
              )}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </section>

      <section className="space-y-0.5">
        {filteredPosts.map((post) => (
          <TalentCard key={post.id} post={post} onClick={() => navigate(`/talent/${post.id}`)} />
        ))}
      </section>

      {/* Floating Action Button */}
      <div className="fixed bottom-28 right-6 z-[60]">
        <AnimatePresence>
          {showFabMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className={cn(
                "absolute bottom-20 right-0 w-48 rounded-3xl shadow-2xl overflow-hidden p-2",
                theme === 'dark' ? "bg-[#2A2A2A] border border-white/10" : "bg-white border border-gray-100"
              )}
            >
              {[
                { label: '스포츠', icon: '⚽', color: 'text-orange-500' },
                { label: '음악', icon: '🎸', color: 'text-pink-500' },
                { label: '자기개발', icon: '📚', color: 'text-blue-500' },
                { label: '영상편집', icon: '🎬', color: 'text-cyan-500' },
                { label: '부동산', icon: '🏠', color: 'text-orange-600' },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    setShowFabMenu(false);
                    setShowWriteModal(true);
                    setWriteType('learn');
                    setWriteStep(1);
                    setWriteData({ ...writeData, category: item.label });
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm font-bold">{item.label}</span>
                </button>
              ))}
              <div className={cn("h-px my-2", theme === 'dark' ? "bg-white/10" : "bg-gray-100")} />
              <button 
                onClick={() => { 
                  setShowFabMenu(false); 
                  setShowWriteModal(true); 
                  setWriteType('share');
                  setWriteStep(1);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
              >
                <span className="text-lg">🤝</span>
                <span className="text-sm font-bold">재능 알려주기</span>
              </button>
              <button 
                onClick={() => { 
                  setShowFabMenu(false); 
                  setShowWriteModal(true); 
                  setWriteType('share');
                  setWriteStep(1);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
              >
                <span className="text-lg">✨</span>
                <span className="text-sm font-bold">나의 재능</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowFabMenu(!showFabMenu)}
          className="w-14 h-14 bg-primary text-black rounded-full flex items-center justify-center shadow-xl"
        >
          {showFabMenu ? <X size={28} /> : <Plus size={28} />}
        </motion.button>
      </div>

      {/* Write Post Modal */}
      <AnimatePresence>
        {showWriteModal && (
          <div className="fixed inset-0 z-[200] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowWriteModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={cn(
                "relative w-full max-w-lg h-[90vh] rounded-t-[40px] flex flex-col",
                theme === 'dark' ? 'bg-surface' : 'bg-white'
              )}
            >
              <header className="flex items-center justify-between p-6 border-b border-white/5">
                <button onClick={() => {
                  if (writeStep > 1) setWriteStep(writeStep - 1);
                  else setShowWriteModal(false);
                }}><ArrowRight size={24} className="rotate-180" /></button>
                <div className="flex flex-col items-center">
                  <h2 className="font-bold">{writeType === 'learn' ? '배우고 싶어요' : '알려드려요'}</h2>
                  <span className="text-[10px] text-primary font-bold">{writeStep} / {writeType === 'learn' ? '5' : '3'}</span>
                </div>
                <button onClick={() => setShowWriteModal(false)}><X size={24} /></button>
              </header>

              <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
                {writeType === 'learn' ? (
                  <>
                    {writeStep === 1 && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-bold">어떤 분을 찾고계세요?</h3>
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                          <input
                            type="text"
                            placeholder={writeData.category === '부동산' ? "어떤 매물을 찾으시나요?" : `${writeData.category} 검색`}
                            value={writeData.searchPerson}
                            onChange={(e) => setWriteData({ ...writeData, searchPerson: e.target.value })}
                            className={cn(
                              "w-full p-4 pl-12 rounded-2xl focus:outline-none",
                              theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                            )}
                          />
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(writeData.category === '스포츠' ? ['축구', '농구', '야구', '테니스', '수영', '필라테스', '골프'] :
                            writeData.category === '음악' ? ['피아노', '기타', '드럼', '보컬', '바이올린', '작곡'] :
                            writeData.category === '부동산' ? ['아파트', '빌라', '오피스텔', '상가', '토지'] :
                            ['추천 키워드1', '추천 키워드2']
                          ).map(tag => (
                            <button
                              key={tag}
                              onClick={() => setWriteData({ ...writeData, searchPerson: tag })}
                              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs"
                            >
                              {tag}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {writeStep === 2 && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-bold">배우고싶게 된 이유를 어필해주세요!</h3>
                        <div className={cn(
                          "p-4 rounded-2xl mb-4",
                          theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                        )}>
                          <p className="text-xs text-text-muted mb-2">EX) 테니스를 친구와 치다가 너무 재밌어서 배우고싶게 됐습니다. (10자 이상)</p>
                          <textarea
                            placeholder="이유를 입력해주세요"
                            value={writeData.reason}
                            onChange={(e) => setWriteData({ ...writeData, reason: e.target.value })}
                            className="w-full bg-transparent focus:outline-none font-medium h-32 resize-none text-sm"
                          />
                        </div>
                        {writeData.reason.length > 0 && writeData.reason.length < 10 && (
                          <p className="text-xs text-red-500">10글자 이상 입력해주세요.</p>
                        )}
                      </div>
                    )}

                    {writeStep === 3 && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-bold">어떤 제목으로 올릴까요?</h3>
                        <div className={cn(
                          "p-4 rounded-2xl mb-4",
                          theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                        )}>
                          <p className="text-sm text-text-muted mb-1">ex) {writeData.searchPerson}를 배우고 싶습니다</p>
                          <input
                            type="text"
                            placeholder="제목을 입력해주세요 (6글자 이상)"
                            value={writeData.title}
                            onChange={(e) => setWriteData({ ...writeData, title: e.target.value })}
                            className="w-full bg-transparent focus:outline-none font-bold"
                          />
                        </div>
                        {writeData.title.length > 0 && writeData.title.length < 6 && (
                          <p className="text-xs text-red-500">6글자 이상 입력해주세요.</p>
                        )}
                      </div>
                    )}

                    {writeStep === 4 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl font-bold mb-4">원하는 장소</h3>
                          <div className={cn(
                            "p-4 rounded-2xl",
                            theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                          )}>
                            <input
                              type="text"
                              placeholder="예) 강남역 11번 출구"
                              value={writeData.location}
                              onChange={(e) => setWriteData({ ...writeData, location: e.target.value })}
                              className="w-full bg-transparent focus:outline-none font-medium"
                            />
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xl font-bold mb-4">연락처</h3>
                          <p className="text-xs text-text-muted mb-2">연락처는 안심번호로 표시돼요.</p>
                          <input
                            type="text"
                            placeholder="010-1234-5678"
                            value={writeData.contact}
                            onChange={(e) => setWriteData({ ...writeData, contact: formatPhoneNumber(e.target.value) })}
                            className={cn(
                              "w-full p-4 rounded-2xl focus:outline-none",
                              theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                            )}
                          />
                          <label className="flex items-center gap-2 mt-4 cursor-pointer">
                            <button
                              onClick={() => setWriteData({ ...writeData, noCall: !writeData.noCall })}
                              className={cn(
                                "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                                writeData.noCall ? "bg-primary border-primary" : theme === 'dark' ? "bg-white/5 border-white/10" : "bg-gray-100 border-gray-200"
                              )}
                            >
                              {writeData.noCall && <Check size={12} className="text-black" />}
                            </button>
                            <span className="text-sm">전화 안 받기</span>
                          </label>
                        </div>
                      </div>
                    )}

                    {writeStep === 5 && (
                      <div className="space-y-8">
                        <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setWriteData({ ...writeData, agreed: !writeData.agreed })}
                              className={cn(
                                "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                writeData.agreed ? "bg-primary border-primary" : "border-white/20"
                              )}
                            >
                              {writeData.agreed && <Check size={14} className="text-black" />}
                            </button>
                            <span className="font-bold">다제 준수 사항 동의</span>
                          </div>
                          <ChevronDown size={20} className="text-text-muted" />
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {writeStep === 1 && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-bold">재능 알려주기</h3>
                        <div className={cn(
                          "p-4 rounded-2xl mb-4",
                          theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                        )}>
                          <p className="text-xs text-text-muted mb-2">제목을 입력해주세요 (6글자 이상)</p>
                          <input
                            type="text"
                            placeholder="예) 영상 편집 알려드립니다"
                            value={writeData.title}
                            onChange={(e) => setWriteData({ ...writeData, title: e.target.value })}
                            className="w-full bg-transparent focus:outline-none font-bold"
                          />
                        </div>
                        {writeData.title.length > 0 && writeData.title.length < 6 && (
                          <p className="text-xs text-red-500">6글자 이상 입력해주세요.</p>
                        )}
                        
                        <div className="space-y-4">
                          <p className="font-bold text-sm">나의 재능 (마이페이지)</p>
                          <div className="space-y-3">
                            {[
                              { name: '피아노', icon: '🎹' },
                              { name: '영상편집', icon: '🎬' }
                            ].map(skill => (
                              <div 
                                key={skill.name}
                                className={cn(
                                  "p-4 rounded-2xl flex items-center justify-between border",
                                  theme === 'dark' ? "bg-white/5 border-white/10" : "bg-gray-50 border-gray-100"
                                )}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{skill.icon}</span>
                                  <p className="font-bold text-sm">{skill.name}</p>
                                </div>
                                <Badge variant="primary" className="px-3">전문가</Badge>
                              </div>
                            ))}
                          </div>
                          <p className="text-[10px] text-text-muted text-center">※ 마이페이지에 등록된 재능이 자동으로 노출됩니다.</p>
                        </div>
                      </div>
                    )}

                    {writeStep === 2 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl font-bold mb-4">원하는 장소</h3>
                          <div className={cn(
                            "p-4 rounded-2xl",
                            theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                          )}>
                            <input
                              type="text"
                              placeholder="예) 강남역 11번 출구"
                              value={writeData.location}
                              onChange={(e) => setWriteData({ ...writeData, location: e.target.value })}
                              className="w-full bg-transparent focus:outline-none font-medium"
                            />
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xl font-bold mb-4">연락처</h3>
                          <p className="text-xs text-text-muted mb-2">연락처는 안심번호로 표시돼요.</p>
                          <input
                            type="text"
                            placeholder="010-1234-5678"
                            value={writeData.contact}
                            onChange={(e) => setWriteData({ ...writeData, contact: formatPhoneNumber(e.target.value) })}
                            className={cn(
                              "w-full p-4 rounded-2xl focus:outline-none",
                              theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                            )}
                          />
                          <label className="flex items-center gap-2 mt-4 cursor-pointer">
                            <button
                              onClick={() => setWriteData({ ...writeData, noCall: !writeData.noCall })}
                              className={cn(
                                "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                                writeData.noCall ? "bg-primary border-primary" : theme === 'dark' ? "bg-white/5 border-white/10" : "bg-gray-100 border-gray-200"
                              )}
                            >
                              {writeData.noCall && <Check size={12} className="text-black" />}
                            </button>
                            <span className="text-sm">전화 안 받기</span>
                          </label>
                        </div>
                      </div>
                    )}

                    {writeStep === 3 && (
                      <div className="space-y-8">
                        <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setWriteData({ ...writeData, agreed: !writeData.agreed })}
                              className={cn(
                                "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                writeData.agreed ? "bg-primary border-primary" : "border-white/20"
                              )}
                            >
                              {writeData.agreed && <Check size={14} className="text-black" />}
                            </button>
                            <span className="font-bold">다제 준수 사항 동의</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="p-6 border-t border-white/5">
                <button
                  disabled={
                    (writeType === 'learn' && (
                      (writeStep === 1 && !writeData.searchPerson) ||
                      (writeStep === 2 && writeData.reason.length < 10) ||
                      (writeStep === 3 && writeData.title.length < 6) ||
                      (writeStep === 4 && (!writeData.location || !writeData.contact)) ||
                      (writeStep === 5 && !writeData.agreed)
                    )) ||
                    (writeType === 'share' && (
                      (writeStep === 1 && writeData.title.length < 6) ||
                      (writeStep === 2 && (!writeData.location || !writeData.contact)) ||
                      (writeStep === 3 && !writeData.agreed)
                    ))
                  }
                  onClick={() => {
                    const maxStep = writeType === 'learn' ? 5 : 3;
                    if (writeStep < maxStep) setWriteStep(writeStep + 1);
                    else {
                      setShowWriteModal(false);
                      setWriteStep(1);
                    }
                  }}
                  className={cn(
                    "w-full toss-button font-bold text-lg transition-all",
                    ((writeType === 'learn' && (
                      (writeStep === 1 && !writeData.searchPerson) ||
                      (writeStep === 2 && writeData.reason.length < 10) ||
                      (writeStep === 3 && writeData.title.length < 6) ||
                      (writeStep === 4 && (!writeData.location || !writeData.contact)) ||
                      (writeStep === 5 && !writeData.agreed)
                    )) ||
                    (writeType === 'share' && (
                      (writeStep === 1 && writeData.title.length < 6) ||
                      (writeStep === 2 && (!writeData.location || !writeData.contact)) ||
                      (writeStep === 3 && !writeData.agreed)
                    )))
                      ? "bg-gray-500/20 text-gray-500"
                      : "bg-primary text-black"
                  )}
                >
                  {writeStep === (writeType === 'learn' ? 5 : 3) ? '완료' : '다음'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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

      {/* Location Modal */}
      <AnimatePresence>
        {showLocationModal && (
          <div className="fixed inset-0 z-[120] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLocationModal(false)}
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
              
              <div className="flex items-center gap-4 mb-6">
                <button onClick={() => setShowLocationModal(false)} className="text-text-muted">
                  <ArrowRight size={24} className="rotate-180" />
                </button>
                <h2 className="text-xl font-bold">위치 설정</h2>
              </div>
              
              <div className="flex gap-2 mb-8">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                  <input
                    type="text"
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                    placeholder="주소 또는 동네를 입력하세요"
                    className="w-full bg-black/40 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <button 
                  onClick={() => { setShowLocationModal(false); navigate('/map'); }}
                  className="bg-surface p-4 rounded-2xl text-primary"
                >
                  <MapPin size={24} />
                </button>
              </div>

              <button 
                onClick={() => {
                  setCurrentLocation('위치 상관없음');
                  setShowLocationModal(false);
                }}
                className="w-full p-4 mb-4 rounded-2xl flex items-center justify-center gap-3 bg-primary/10 text-primary font-bold transition-colors"
              >
                <MapPin size={20} />
                <span>위치 상관없음</span>
              </button>

              <div className="space-y-4 max-h-60 overflow-y-auto no-scrollbar">
                {['강남역', '강남구청', '서초동', '역삼동'].filter(l => l.includes(locationSearch)).map(loc => (
                  <button 
                    key={loc} 
                    onClick={() => {
                      setCurrentLocation(loc);
                      setShowLocationModal(false);
                    }}
                    className="w-full p-4 rounded-2xl flex items-center gap-3 hover:bg-primary/10 transition-colors"
                  >
                    <MapPin size={20} className="text-text-muted" />
                    <span className="font-bold">{loc}</span>
                  </button>
                ))}
                {locationSearch && !['강남역', '강남구청', '서초동', '역삼동'].some(l => l.includes(locationSearch)) && (
                  <button 
                    onClick={() => {
                      setCurrentLocation(locationSearch);
                      setShowLocationModal(false);
                    }}
                    className="w-full p-4 rounded-2xl flex items-center gap-3 hover:bg-primary/10 transition-colors"
                  >
                    <MapPin size={20} className="text-text-muted" />
                    <span className="font-bold">'{locationSearch}' 근처로 설정</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-xs bg-surface rounded-[32px] p-8 text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{showConfirm}으로<br />변경하시겠습니까?</h3>
              <p className="text-sm text-text-muted mb-8">해당 동네의 재능 스왑 게시글을<br />불러옵니다.</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowConfirm(null)}
                  className="flex-1 py-4 rounded-2xl font-bold bg-white/5"
                >
                  취소
                </button>
                <button 
                  onClick={() => {
                    setCurrentLocation(showConfirm);
                    setShowConfirm(null);
                    setShowLocationModal(false);
                  }}
                  className="flex-1 py-4 rounded-2xl font-bold bg-primary text-black"
                >
                  변경하기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Tier Info Modal */}
      <AnimatePresence>
        {showTierInfo && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTierInfo(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className={cn(
                "relative w-full max-w-sm rounded-[40px] p-8 shadow-2xl max-h-[85vh] overflow-y-auto no-scrollbar",
                theme === 'dark' ? 'bg-surface border border-white/10' : 'bg-white border border-gray-100'
              )}
            >
              <button 
                onClick={() => setShowTierInfo(false)}
                className="absolute top-6 right-6 text-text-muted"
              >
                <X size={24} />
              </button>
              
              <h2 className="text-2xl font-black mb-8 text-center">다제 재능 티어</h2>
              
              <div className="space-y-6">
                {tiers.map((tier) => (
                  <div key={tier.name} className="flex items-center gap-5">
                    <div className={cn(
                      "w-16 h-16 rounded-3xl flex items-center justify-center text-3xl shadow-inner",
                      tier.color
                    )}>
                      {tier.char}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-black text-lg">{tier.name}</span>
                      </div>
                      <p className="text-sm text-text-muted font-medium leading-snug">{tier.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setShowTierInfo(false)}
                className="w-full mt-10 toss-button bg-primary text-black"
              >
                확인했어요
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
