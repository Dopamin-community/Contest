import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, ShieldCheck, ArrowRight, Star, Award, Briefcase, GraduationCap, Heart, Calendar, MessageSquare, Sparkles, MessageCircle, Edit2, Check, Camera, PlusCircle, ChevronRight, Home, Share2, MoreVertical, ArrowLeft, User, Copy, Mail, MessageSquare as MessageIcon, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TalentPost } from '../types';
import Badge from '../components/Badge';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import { useWishlist } from '../context/WishlistContext';
import { MOCK_POSTS } from '../constants';

export default function TalentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [selectedPost, setSelectedPost] = useState<TalentPost | null>(null);
  const [showTierInfo, setShowTierInfo] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showIntroPopup, setShowIntroPopup] = useState(false);
  const [tempIntro, setTempIntro] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  const isMe = id === 'me';
  const isLiked = id ? isInWishlist(id) : false;

  const handleLikeToggle = () => {
    if (!selectedPost || !id) return;
    if (isLiked) {
      removeFromWishlist(id);
    } else {
      addToWishlist({
        id: selectedPost.id,
        name: selectedPost.userName,
        avatar: selectedPost.userAvatar,
        tier: selectedPost.tier || '전문가',
        talent: selectedPost.give[0] || '재능',
      });
    }
  };

  useEffect(() => {
    const post = MOCK_POSTS.find(p => p.id === id);
    if (post) {
      setSelectedPost(post);
    } else if (id === 'me') {
      const savedData = localStorage.getItem('myTalentData');
      if (savedData) {
        setSelectedPost(JSON.parse(savedData));
      } else {
        setSelectedPost({
          id: 'me',
          userName: '김태우',
          userAvatar: 'https://picsum.photos/seed/user1/200/200',
          title: '방송국 5년 경력의 고퀄리티 영상 편집',
          description: '안녕하세요! 방송국에서 5년 동안 근무하며 다양한 예능과 다큐멘터리를 편집해온 김태우입니다. 단순한 컷 편집을 넘어 시청자의 시선을 사로잡는 연출과 자막 작업을 도와드려요.',
          thumbnail: 'https://picsum.photos/seed/edit_me/800/800',
          location: '서교동',
          distance: '내 위치',
          category: '영상',
          give: ['영상 편집', 'Premiere Pro', 'After Effects'],
          take: ['React 개발', '영어 회화'],
          tier: '전문가',
          experience: '5년',
          detailedExperience: 'MBC C&I 영상제작팀 근무 (5년)',
          education: '한국예술종합학교 영상원 졸업',
          skillsList: ['Premiere Pro', 'After Effects', 'Final Cut Pro', 'DaVinci Resolve'],
          introduction: '나만의 이야기를 들려주세요',
          certifications: [
            { type: 'worknet', label: '영상 기획 전문가 과정 수료', detail: '방송국 5년 근무 경력' },
            { type: 'qnet', label: '멀티미디어콘텐츠제작전문가', detail: '국가기술자격 보유' }
          ],
          reviews: [
            { id: 'r1', userName: '이민수', userAvatar: 'https://picsum.photos/seed/u1/100/100', rating: 5, content: '정말 꼼꼼하게 편집해주셔서 감사합니다!', date: '2024.03.15' },
            { id: 'r2', userName: '김지연', userAvatar: 'https://picsum.photos/seed/u2/100/100', rating: 5, content: '센스 있는 자막 작업이 인상적이었어요.', date: '2024.03.10' }
          ]
        });
      }
    }
  }, [id]);

  const handleSave = () => {
    if (selectedPost && isMe) {
      localStorage.setItem('myTalentData', JSON.stringify(selectedPost));
      setHasChanges(false);
      setIsEditing(false);
    }
  };

  const updatePost = (updates: Partial<TalentPost>) => {
    if (selectedPost) {
      setSelectedPost({ ...selectedPost, ...updates });
      setHasChanges(true);
    }
  };

  const careerOptions = ['신입', ...Array.from({ length: 15 }, (_, i) => `${i + 1}년`), '16년 이상'];

  const tiers = [
    { name: '초보', char: '🐣', desc: '미숙해요. 이제 막 시작한 단계예요!', color: 'bg-gray-500/10 text-gray-400' },
    { name: '중수', char: '🐥', desc: '어느정도 해요. 기본기는 확실합니다!', color: 'bg-blue-500/10 text-blue-400' },
    { name: '고수', char: '🦅', desc: '회사 다니시는 거 같음. 실무 능력이 뛰어나요!', color: 'bg-purple-500/10 text-purple-400' },
    { name: '전문가', char: '👑', desc: '바로 혼자서 창업 가능! 마스터 단계입니다.', color: 'bg-primary/10 text-primary' },
  ];

  const [showShare, setShowShare] = useState(false);

  if (!selectedPost) return null;

  return (
    <div className={cn(
      "max-w-lg mx-auto min-h-screen transition-colors duration-300",
      theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
    )}>
      <header className={cn(
        "flex items-center justify-between px-5 py-4 border-b sticky top-0 z-50 transition-colors duration-300",
        theme === 'dark' ? 'bg-black/80 border-white/10 backdrop-blur-md' : 'bg-white/80 border-gray-100 backdrop-blur-md'
      )}>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
          <button onClick={() => navigate('/')}><Home size={24} /></button>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setShowShare(true)}><Share2 size={24} /></button>
          <button><MoreVertical size={24} /></button>
        </div>
      </header>

      <div className="flex-1">
        <div className="p-6 pb-32">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/5">
            <div className="relative">
              <img src={selectedPost.userAvatar} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
              {isEditing && (
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center">
                  <Camera size={16} className="text-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base">{selectedPost.userName}</span>
                  </div>
                  <p className="text-xs text-text-muted">{selectedPost.location}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <span className="text-primary font-black text-lg">42.2°C</span>
                    <span className="text-xl">🥳</span>
                  </div>
                  <div className="flex items-center justify-end">
                    <div className="w-20 h-1 bg-gray-200 rounded-full overflow-hidden">
                      <div className="w-[42%] h-full bg-primary" />
                    </div>
                  </div>
                  <p className="text-[10px] text-text-muted underline mt-1">매너온도</p>
                </div>
              </div>
            </div>
          </div>

          {isEditing ? (
            <div className="space-y-4 mb-8">
              <input
                type="text"
                value={selectedPost.title}
                onChange={(e) => updatePost({ title: e.target.value })}
                className={cn(
                  "w-full p-4 rounded-2xl font-bold text-lg focus:outline-none",
                  theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                )}
                placeholder="제목을 입력하세요"
              />
              <textarea
                value={selectedPost.description}
                onChange={(e) => updatePost({ description: e.target.value })}
                className={cn(
                  "w-full p-4 rounded-2xl text-sm leading-relaxed focus:outline-none h-32 resize-none",
                  theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                )}
                placeholder="내용을 입력하세요"
              />
            </div>
          ) : (
            <div onClick={() => isMe && setIsEditing(true)} className={cn(isMe && "cursor-pointer hover:opacity-80 transition-opacity")}>
              <h1 className="text-xl font-bold mb-3">{selectedPost.title}</h1>
              <p className={cn(
                "text-sm leading-relaxed mb-8",
                theme === 'dark' ? "text-gray-300" : "text-gray-600"
              )}>{selectedPost.description}</p>
            </div>
          )}

          {/* My Talent Section */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base">{selectedPost.userName}님의 재능</h3>
            </div>
            <div className="space-y-3">
              {[
                { name: '피아노', icon: '🎹' },
                { name: '영상편집', icon: '🎬' }
              ].map(skill => (
                <div 
                  key={skill.name}
                  className={cn(
                    "toss-card flex items-center justify-between py-4",
                    theme === 'dark' ? "bg-surface/50 border-white/5" : "bg-gray-50 border-gray-100"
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
          </section>

          {/* Certifications Section */}
          <section className="mb-8">
            <h3 className="font-bold text-base mb-4">인증 내역</h3>
            <div className="space-y-2">
              {selectedPost.certifications?.map((cert, i) => (
                <div key={i} className={cn(
                  "toss-card flex items-center gap-3 py-3 px-4",
                  theme === 'dark' ? 'bg-surface/50 border-white/5' : 'bg-gray-50 border-gray-100'
                )}>
                  <div className={cn(
                    "p-1.5 rounded-lg",
                    cert.type === 'worknet' && "bg-blue-500/10 text-blue-400",
                    cert.type === 'health' && "bg-orange-500/10 text-orange-400",
                    cert.type === 'qnet' && "bg-purple-500/10 text-purple-400"
                  )}>
                    {cert.type === 'worknet' && <GraduationCap size={16} />}
                    {cert.type === 'health' && <Briefcase size={16} />}
                    {cert.type === 'qnet' && <Award size={16} />}
                  </div>
                  <div>
                    <p className="font-bold text-xs">{cert.label}</p>
                    <p className="text-[9px] text-text-muted">{cert.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills Section */}
          <div className="space-y-6 mb-8">
            <div className={cn(
              "toss-card border-primary/20 bg-primary/5",
              theme === 'light' && "bg-primary/10 border-primary/30"
            )}>
              <h3 className="font-bold text-primary mb-3 flex items-center gap-2">
                <ShieldCheck size={18} /> 가르쳐드릴 수 있어요
              </h3>
              {isMe ? (
                <input
                  type="text"
                  value={selectedPost.give.join(', ')}
                  onChange={(e) => updatePost({ give: e.target.value.split(',').map(s => s.trim()) })}
                  placeholder="가르쳐줄 재능을 쉼표로 구분하여 입력하세요"
                  className={cn(
                    "w-full p-3 rounded-xl text-sm focus:outline-none bg-white/10",
                    theme === 'light' && "bg-white/50"
                  )}
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {selectedPost.give.map(s => <Badge key={s} variant="primary">{s}</Badge>)}
                </div>
              )}
            </div>
          </div>

          {/* Reviews Section */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base">리뷰 {selectedPost.reviews?.length || 0}</h3>
              <div className="flex items-center gap-1 text-primary">
                <Star size={14} fill="currentColor" />
                <span className="font-bold text-sm">4.9</span>
              </div>
            </div>
            <div className="space-y-4">
              {selectedPost.reviews?.map(review => (
                <div key={review.id} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <img src={review.userAvatar} className="w-5 h-5 rounded-full" referrerPolicy="no-referrer" />
                    <span className="text-xs font-bold">{review.userName}</span>
                    <span className="text-[9px] text-text-muted">{review.date}</span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">{review.content}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Similar Items Section */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base">보고 있는 재능과 비슷한 재능</h3>
              <ChevronRight size={20} className="text-text-muted" />
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
              {MOCK_POSTS.filter(p => p.id !== selectedPost.id).map((post) => (
                <div key={post.id} className="flex-shrink-0 w-48 p-4 rounded-2xl bg-surface/30 border border-white/5">
                  <p className="text-sm font-bold truncate mb-2">{post.title}</p>
                  <div className="flex items-center gap-3 text-text-muted">
                    <div className="flex items-center gap-1">
                      <User size={12} />
                      <span className="text-[10px]">124</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare size={12} />
                      <span className="text-[10px]">{post.reviews?.length || 0}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {isMe && hasChanges && (
        <div className={cn(
          "p-5 pb-safe-bottom border-t sticky bottom-0 z-20",
          theme === 'dark' ? 'bg-black/80 border-white/10' : 'bg-white/80 border-gray-100',
          "backdrop-blur-lg"
        )}>
          <button 
            onClick={handleSave}
            className="w-full toss-button bg-primary text-black font-bold text-lg"
          >
            저장하기
          </button>
        </div>
      )}

      {!isMe && (
        <div className={cn(
          "p-5 pb-safe-bottom border-t sticky bottom-0 z-20",
          theme === 'dark' ? 'bg-black/80 border-white/10' : 'bg-white/80 border-gray-100',
          "backdrop-blur-lg"
        )}>
          <div className="flex gap-3 items-stretch h-20">
            <button 
              onClick={handleLikeToggle}
              className={cn(
                "px-5 rounded-2xl transition-all active:scale-90 flex items-center justify-center",
                theme === 'dark' ? 'bg-surface' : 'bg-gray-100'
              )}
            >
              <Heart size={24} className={cn(isLiked ? "text-red-500 fill-red-500" : "text-text-muted")} />
            </button>
            <button className={cn(
              "flex-1 rounded-2xl font-bold text-base flex flex-col items-center justify-center gap-1 transition-all active:scale-95",
              theme === 'dark' ? 'bg-surface text-white' : 'bg-gray-100 text-black'
            )} onClick={() => navigate('/chat')}>
              <span>채팅하기</span>
            </button>
            <button className="flex-1 rounded-2xl font-bold text-base flex flex-col items-center justify-center gap-1 bg-primary text-black transition-all active:scale-95" onClick={() => navigate(`/booking/${selectedPost.id}`)}>
              <span>약속잡기</span>
            </button>
          </div>
        </div>
      )}

      {/* Introduction Popup */}
      <AnimatePresence>
        {showIntroPopup && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowIntroPopup(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className={cn(
                "relative w-full max-w-sm rounded-[40px] p-8 shadow-2xl",
                theme === 'dark' ? 'bg-surface border border-white/10' : 'bg-white border border-gray-100'
              )}
            >
              <h2 className="text-xl font-bold mb-6">나만의 이야기</h2>
              <textarea
                autoFocus
                value={tempIntro}
                onChange={(e) => {
                  if (e.target.value.length <= 250) {
                    setTempIntro(e.target.value);
                    // Auto-save to post state (temporary)
                    updatePost({ introduction: e.target.value });
                  }
                }}
                placeholder="나만의 이야기를 들려주세요 (최대 250자)"
                className={cn(
                  "w-full p-4 rounded-2xl text-sm leading-relaxed focus:outline-none h-48 resize-none mb-2",
                  theme === 'dark' ? "bg-white/5" : "bg-gray-100"
                )}
              />
              <div className="flex justify-end mb-6">
                <span className={cn(
                  "text-[10px] font-bold",
                  tempIntro.length >= 250 ? "text-red-500" : "text-text-muted"
                )}>
                  {tempIntro.length} / 250
                </span>
              </div>
              <button 
                onClick={() => {
                  updatePost({ introduction: tempIntro });
                  setShowIntroPopup(false);
                }}
                className="w-full toss-button bg-primary text-black font-bold"
              >
                저장
              </button>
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

      {/* Share Sheet Modal */}
      <AnimatePresence>
        {showShare && (
          <div className="fixed inset-0 z-[200] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowShare(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={cn(
                "relative w-full max-w-lg rounded-t-[32px] p-6 pb-12 max-h-[70vh] overflow-y-auto no-scrollbar",
                theme === 'dark' ? 'bg-[#1C1C1E]' : 'bg-white'
              )}
            >
              <div className="w-12 h-1 bg-gray-600 rounded-full mx-auto mb-6" />
              
              <div className="flex items-center gap-3 mb-8 p-4 bg-white/5 rounded-2xl">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold">가I</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-text-muted truncate">당근에서 이 글을 확인해보세요!</p>
                  <p className="text-[10px] text-blue-400 truncate">https://www.daange.com/articles/1150654233</p>
                </div>
                <button onClick={() => setShowShare(false)} className="text-text-muted"><X size={20} /></button>
              </div>

              <div className="flex gap-6 overflow-x-auto no-scrollbar mb-8 pb-2">
                {[
                  { name: '정태우', icon: 'https://picsum.photos/seed/u1/100/100' },
                  { name: '하남자', icon: 'https://picsum.photos/seed/u2/100/100' },
                  { name: '호날두', icon: 'https://picsum.photos/seed/u3/100/100' },
                  { name: '놀기만하는 스터디', icon: 'https://picsum.photos/seed/u4/100/100' },
                ].map((user) => (
                  <div key={user.name} className="flex flex-col items-center gap-2 flex-shrink-0 w-16">
                    <div className="relative">
                      <img src={user.icon} className="w-14 h-14 rounded-full" />
                      <div className="absolute -bottom-1 -right-1 bg-yellow-400 p-1 rounded-full border-2 border-[#1C1C1E]">
                        <MessageIcon size={10} className="text-black fill-black" />
                      </div>
                    </div>
                    <span className="text-[10px] text-center line-clamp-2">{user.name}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-6 mb-8">
                {[
                  { label: 'AirDrop', icon: <Send size={24} className="text-blue-400" /> },
                  { label: '메시지', icon: <MessageCircle size={24} className="text-green-500" /> },
                  { label: 'Mail', icon: <Mail size={24} className="text-blue-500" /> },
                  { label: '메모', icon: <Copy size={24} className="text-yellow-500" /> },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-2">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-[10px]">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1">
                {['복사', '이미지 저장', '연락처에 지정', '프린트'].map((action) => (
                  <button key={action} className="w-full text-left py-4 px-4 hover:bg-white/5 transition-colors border-b border-white/5 last:border-none font-medium">
                    {action}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
