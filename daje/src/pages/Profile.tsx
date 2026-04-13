import React, { useState, useRef, useEffect } from 'react';
import { Settings, ShieldCheck, Award, Briefcase, GraduationCap, ChevronRight, Sparkles, PlusCircle, X, Camera, ArrowRight, Star, Moon, Sun, Monitor, CalendarCheck, MessageSquareText, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Badge from '../components/Badge';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import confetti from 'canvas-confetti';

export default function Profile() {
  const navigate = useNavigate();
  const [isCertifying, setIsCertifying] = useState(false);
  const [isCertified, setIsCertified] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [addStep, setAddStep] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const [showTierInfo, setShowTierInfo] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [selectedSkillTier, setSelectedSkillTier] = useState<string | null>(null);
  const [talentInput, setTalentInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { theme, setTheme } = useTheme();

  const tierRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const certHistoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showTierInfo && selectedSkillTier && tierRefs.current[selectedSkillTier]) {
      setTimeout(() => {
        tierRefs.current[selectedSkillTier]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }
  }, [showTierInfo, selectedSkillTier]);

  const talentPool = ['축구', '영상 편집', 'React 개발', '영어 회화', '필라테스', '기타 연주', '베이킹', '드로잉'];

  const handleTalentInput = (val: string) => {
    setTalentInput(val);
    if (val.trim()) {
      setSuggestions(talentPool.filter(t => t.includes(val)));
    } else {
      setSuggestions([]);
    }
  };

  const handleOneClickCert = () => {
    setIsCertifying(true);
    setTimeout(() => {
      setIsCertifying(false);
      setIsCertified(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#CBFF00', '#ffffff', '#8b5cf6']
      });
      setTimeout(() => {
        certHistoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 500);
    }, 2500);
  };

  const stats = [
    { label: '매너 온도', value: '37.5°' },
    { label: '활동 지역', value: '서교동' },
    { label: '응답률', value: '98%' },
  ];

  const [mySkills, setMySkills] = useState([
    { name: '영상 편집', tier: '전문가', reviews: 24, icon: '🎬' },
    { name: 'React 개발', tier: '고수', reviews: 12, icon: '💻' },
  ]);

  const removeSkill = (name: string) => {
    setMySkills(mySkills.filter(s => s.name !== name));
    setShowDeleteConfirm(null);
  };

  const tiers = [
    { name: '초보', char: '🐣', desc: '미숙해요. 이제 막 시작한 단계예요!', color: 'bg-gray-500/10 text-gray-400' },
    { name: '중수', char: '🐥', desc: '어느정도 해요. 기본기는 확실합니다!', color: 'bg-blue-500/10 text-blue-400' },
    { name: '고수', char: '🦅', desc: '회사 다니시는 거 같음. 실무 능력이 뛰어나요!', color: 'bg-purple-500/10 text-purple-400' },
    { name: '전문가', char: '👑', desc: '바로 혼자서 창업 가능! 마스터 단계입니다.', color: 'bg-primary/10 text-primary' },
  ];

  const myAppointments = [
    { label: '약속 내역', icon: <CalendarCheck size={20} />, desc: '진행 중 · 완료 · 취소', path: '/profile/history' },
    { label: '내가 쓴 약속 후기', icon: <MessageSquareText size={20} />, desc: '작성한 후기 8건', path: '/profile/my-reviews' },
    { label: '상대방이 쓴 약속 후기', icon: <UserRound size={20} />, desc: '받은 후기 15건', path: '/profile/received-reviews' },
  ];

  const wishlist = [
    { id: 1, name: '이지은', tier: '마스터 티어', image: 'https://picsum.photos/seed/user2/200/200', talent: '영상 편집' },
    { id: 2, name: '박지민', tier: '고수 티어', image: 'https://picsum.photos/seed/user3/200/200', talent: '영어 회화' },
  ];

  return (
    <div className={cn(
      "pb-24 px-5 pt-6 max-w-lg mx-auto min-h-screen transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">마이페이지</h1>
        <div className="flex gap-4">
          <button onClick={() => setShowSettings(true)}><Settings size={24} /></button>
        </div>
      </header>

      <section
        className="flex items-center gap-5 mb-8"
      >
        <div className="relative">
          <img src="https://picsum.photos/seed/user1/200/200" className="w-20 h-20 rounded-3xl object-cover" referrerPolicy="no-referrer" />
          {isCertified && (
            <div className="absolute -bottom-2 -right-2 bg-primary p-1.5 rounded-full border-4 border-black">
              <ShieldCheck size={16} className="text-black" />
            </div>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-2xl font-black">김태우</h2>
            <Badge variant={isCertified ? "trust" : "secondary"}>
              {isCertified ? "다제 지수 85" : "미인증"}
            </Badge>
          </div>
          <div className="flex flex-wrap gap-1 mt-1">
            {isCertified && (
              <>
                <Badge variant="primary" className="bg-blue-500/20 text-blue-400 border-none text-[9px]">방송국 5년 근무자 📺</Badge>
                <Badge variant="primary" className="bg-purple-500/20 text-purple-400 border-none text-[9px]">자격증 보유자 🏆</Badge>
              </>
            )}
          </div>
        </div>
      </section>

      {isCertified && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-primary/10 border border-primary/20 p-4 rounded-3xl mb-8 flex items-center justify-center gap-2"
        >
          <Sparkles size={18} className="text-primary" />
          <span className="font-bold text-sm text-primary">인증이 완료되었습니다!</span>
        </motion.div>
      )}

      {!isCertified && !isCertifying && (
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleOneClickCert}
          className="toss-button bg-primary text-black mb-8 shadow-lg shadow-primary/20"
        >
          <Sparkles size={20} /> 1초 만에 경력·자격 인증하기
        </motion.button>
      )}

      <AnimatePresence>
        {isCertifying && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="toss-card bg-surface border-none mb-8 py-8 flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
            <p className="font-bold text-lg mb-1">정부 기관 데이터를 불러오는 중...</p>
            <p className="text-xs text-text-muted">워크넷, 건강보험공단, 큐넷 정보를 확인하고 있습니다.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-surface p-4 rounded-3xl text-center">
            <span className="block text-xs text-text-muted font-bold mb-1">{stat.label}</span>
            <span className="text-xl font-black">{stat.value}</span>
          </div>
        ))}
      </div>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">나의 재능</h3>
          <button
            onClick={() => {
              if (mySkills.length >= 3) {
                alert('나의 재능은 세가지까지만 가능합니다.');
                return;
              }
              setShowAdd(true);
              setAddStep(1);
              setTalentInput('');
            }}
            className="text-primary"
          >
            <PlusCircle size={24} />
          </button>
        </div>
        <div className="space-y-3">
          {mySkills.map(skill => (
            <div
              key={skill.name}
              className="relative group"
            >
              <button
                onClick={() => {
                  setSelectedSkillTier(skill.tier);
                  setShowTierInfo(true);
                }}
                className="w-full text-left"
              >
                <div className="toss-card flex items-center justify-between py-4 hover:scale-[1.02] transition-transform">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <div>
                      <p className="font-bold text-sm">{skill.name}</p>
                      <p className="text-[10px] text-text-muted">리뷰 {skill.reviews}개</p>
                    </div>
                  </div>
                  <Badge variant="primary" className="px-3">{skill.tier}</Badge>
                </div>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDeleteConfirm(skill.name);
                }}
                className="absolute -top-2 -right-2 bg-red-500 text-white p-1.5 rounded-full shadow-lg z-10"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          {mySkills.length >= 3 && (
            <p className="text-[10px] text-text-muted mt-2">나의 재능은 세가지까지만 가능합니다.</p>
          )}
        </div>
      </section>

      <section className="mb-8">
        <button
          onClick={() => navigate('/profile/wishlist')}
          className={cn(
            "w-full p-6 rounded-[32px] flex items-center justify-between transition-all active:scale-[0.98]",
            theme === 'dark' ? 'bg-surface border border-white/5' : 'bg-gray-50 border border-gray-100'
          )}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Star size={24} fill="currentColor" />
            </div>
            <div className="text-left">
              <p className="font-bold text-lg">찜목록</p>
              <p className="text-xs text-text-muted">관심 있는 파트너 모아보기</p>
            </div>
          </div>
          <ArrowRight size={20} className="text-text-muted" />
        </button>
      </section>

      <section className="mb-8">
        <h3 className="font-bold text-lg mb-4">나의 약속</h3>
        <div className="space-y-3">
          {myAppointments.map(item => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="w-full text-left toss-card flex items-center justify-between py-4 group"
            >
              <div className="flex items-center gap-3">
                <div className="bg-surface-hover p-2.5 rounded-2xl text-text-muted group-hover:text-primary transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="font-bold text-sm">{item.label}</p>
                  <p className="text-[10px] text-text-muted">{item.desc}</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-text-muted" />
            </button>
          ))}
        </div>
      </section>

      <section className="mb-8" ref={certHistoryRef}>
        <h3 className="font-bold text-lg mb-4">신뢰 인증 내역</h3>
        <div className="space-y-3 opacity-100 transition-opacity">
          <div className={cn("toss-card flex items-center justify-between py-4", !isCertified && "opacity-40")}>
            <div className="flex items-center gap-3">
              <div className="bg-blue-500/10 p-2 rounded-xl text-blue-400">
                <GraduationCap size={20} />
              </div>
              <div>
                <p className="font-bold text-sm">워크넷 (교육 수료)</p>
                <p className="text-[10px] text-text-muted">{isCertified ? "영상 기획 전문가 과정 수료" : "내일배움카드 국비지원 인증"}</p>
              </div>
            </div>
            {isCertified ? <Badge variant="trust">인증됨</Badge> : <Badge variant="outline">미인증</Badge>}
          </div>

          <div className={cn("toss-card flex items-center justify-between py-4", !isCertified && "opacity-40")}>
            <div className="flex items-center gap-3">
              <div className="bg-orange-500/10 p-2 rounded-xl text-orange-400">
                <Briefcase size={20} />
              </div>
              <div>
                <p className="font-bold text-sm">건강보험 (경력)</p>
                <p className="text-[10px] text-text-muted">{isCertified ? "MBC C&I 영상제작팀 근무" : "자격득실확인서 조회"}</p>
              </div>
            </div>
            {isCertified ? <Badge variant="trust">인증됨</Badge> : <Badge variant="outline">미인증</Badge>}
          </div>

          <div className={cn("toss-card flex items-center justify-between py-4", !isCertified && "opacity-40")}>
            <div className="flex items-center gap-3">
              <div className="bg-purple-500/10 p-2 rounded-xl text-purple-400">
                <Award size={20} />
              </div>
              <div>
                <p className="font-bold text-sm">큐넷 (국가자격증)</p>
                <p className="text-[10px] text-text-muted">{isCertified ? "멀티미디어콘텐츠제작전문가" : "국가기술자격 보유 현황"}</p>
              </div>
            </div>
            {isCertified ? <Badge variant="trust">인증됨</Badge> : <Badge variant="outline">미인증</Badge>}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className={cn(
              "fixed inset-0 z-[70] flex flex-col transition-colors duration-300",
              theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
            )}
          >
            <header className={cn(
              "flex items-center justify-between px-5 py-4 border-b",
              theme === 'dark' ? "border-white/10" : "border-gray-100"
            )}>
              <button onClick={() => setShowAdd(false)}><X size={24} /></button>
              <h2 className="font-bold">재능 등록 ({addStep}/3)</h2>
              <div className="w-6" />
            </header>

            <div className="flex-1 p-6 flex flex-col no-scrollbar overflow-y-auto">
              <AnimatePresence mode="wait">
                {addStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-2xl font-bold leading-tight">어떤 재능을<br />나눌 수 있나요?</h3>
                    <div className="relative">
                      <input
                        autoFocus
                        type="text"
                        value={talentInput}
                        onChange={(e) => handleTalentInput(e.target.value)}
                        placeholder="예: 영상 편집, React 개발"
                        className={cn(
                          "w-full py-5 px-6 rounded-2xl font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 text-lg",
                          theme === 'dark' ? "bg-surface text-white" : "bg-gray-100 text-black"
                        )}
                      />
                      <AnimatePresence>
                        {suggestions.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className={cn(
                              "absolute top-full left-0 right-0 mt-2 rounded-2xl shadow-xl overflow-hidden z-10",
                              theme === 'dark' ? "bg-surface border border-white/10" : "bg-white border border-gray-100"
                            )}
                          >
                            {suggestions.map(s => (
                              <button
                                key={s}
                                onClick={() => { setTalentInput(s); setSuggestions([]); }}
                                className={cn(
                                  "w-full px-6 py-4 text-left font-medium hover:bg-primary/10 transition-colors",
                                  theme === 'dark' ? "text-white" : "text-black"
                                )}
                              >
                                {s}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <p className="text-sm text-text-muted">상대방에게 가르쳐줄 수 있는 전문 분야를 적어주세요.</p>
                  </motion.div>
                )}

                {addStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-2xl font-bold leading-tight">해당 재능에 대하여<br />본인을 어필해주세요</h3>
                    <textarea
                      autoFocus
                      placeholder="자신의 재능에 대해 자세히 설명해주세요."
                      rows={6}
                      className={cn(
                        "w-full py-5 px-6 rounded-2xl font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 text-lg resize-none",
                        theme === 'dark' ? "bg-surface text-white" : "bg-gray-100 text-black"
                      )}
                    />
                    <div className="flex gap-3">
                      <div className={cn(
                        "w-20 h-20 rounded-2xl flex items-center justify-center text-text-muted border-2 border-dashed",
                        theme === 'dark' ? "bg-surface border-white/10" : "bg-gray-100 border-gray-200"
                      )}>
                        <Camera size={24} />
                      </div>
                    </div>
                  </motion.div>
                )}

                {addStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-2xl font-bold leading-tight">관련해서 자격증이 있는지<br />불러올 수 있는데 해드릴까요?</h3>
                    <div className="space-y-4">
                      <div className={cn(
                        "p-6 rounded-3xl border-2 border-dashed flex flex-col items-center text-center gap-4",
                        theme === 'dark' ? "bg-surface/50 border-white/10" : "bg-gray-50 border-gray-200"
                      )}>
                        <ShieldCheck size={48} className="text-primary" />
                        <div>
                          <p className="font-bold text-lg mb-1">정부 기관 데이터 연동</p>
                          <p className="text-xs text-text-muted">워크넷, 건강보험공단, 큐넷 정보를 확인하여<br />신뢰도를 높일 수 있습니다.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-auto pb-safe-bottom space-y-3">
                {addStep < 3 ? (
                  <button
                    className="toss-button bg-primary text-black"
                    onClick={() => setAddStep(addStep + 1)}
                  >
                    다음 <ArrowRight size={20} />
                  </button>
                ) : (
                  <>
                    <button
                      className="toss-button bg-primary text-black"
                      onClick={() => setShowAdd(false)}
                    >
                      불러오기 및 등록 완료
                    </button>
                    <button
                      className="w-full py-4 text-text-muted font-bold text-sm"
                      onClick={() => setShowAdd(false)}
                    >
                      건너뛰기
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 z-[110] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettings(false)}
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
              <h2 className="text-xl font-bold mb-8">설정</h2>

              <div className="space-y-8">
                <div className="space-y-4">
                  {['알림 설정', '계정 관리', '개인정보 처리방침', '로그아웃'].map(item => (
                    <button key={item} className="w-full flex items-center justify-between py-2">
                      <span className={cn("font-bold", item === '로그아웃' ? 'text-red-500' : '')}>{item}</span>
                      <ChevronRight size={18} className="text-text-muted" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showTierInfo && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-6">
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
                  <div
                    key={tier.name}
                    ref={el => tierRefs.current[tier.name] = el}
                    className={cn(
                      "flex items-center gap-5 p-4 rounded-3xl transition-all",
                      selectedSkillTier === tier.name ? "bg-primary/10 border-2 border-primary" : "border-2 border-transparent"
                    )}
                  >
                    <div className={cn(
                      "w-16 h-16 rounded-3xl flex items-center justify-center text-3xl shadow-inner",
                      tier.color
                    )}>
                      {tier.char}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-black text-lg">{tier.name}</span>
                        {selectedSkillTier === tier.name && (
                          <Badge variant="primary" className="text-[10px] py-0 px-2">현재 나의 티어</Badge>
                        )}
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
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteConfirm(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className={cn(
                "relative w-full max-w-sm rounded-[40px] p-8 shadow-2xl text-center",
                theme === 'dark' ? 'bg-surface border border-white/10' : 'bg-white border border-gray-100'
              )}
            >
              <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <X size={32} />
              </div>
              <h2 className="text-xl font-bold mb-2">{showDeleteConfirm}을 삭제하시겠습니까?</h2>
              <p className="text-sm text-text-muted mb-8">리뷰는 그대로 남아있습니다.</p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className={cn(
                    "flex-1 py-4 rounded-2xl font-bold",
                    theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                  )}
                >
                  취소
                </button>
                <button
                  onClick={() => removeSkill(showDeleteConfirm)}
                  className="flex-1 py-4 rounded-2xl bg-red-500 text-white font-bold"
                >
                  삭제하기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
