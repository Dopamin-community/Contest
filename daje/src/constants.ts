import { TalentPost, User, StudyRoom } from './types';

export const COLORS = {
  primary: '#CBFF00', // Active Lime
  background: '#FFFFFF',
  surface: '#F2F4F6', // Toss-style gray
  text: '#191F28',
  textMuted: '#8B95A1',
};

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: '김태우',
    avatar: 'https://picsum.photos/seed/user1/200/200',
    dajeIndex: 85,
    location: '마포구 서교동',
    certifications: {
      worknet: true,
      healthInsurance: true,
      qnet: true,
    },
    skills: ['영상 편집', 'Premiere Pro', 'After Effects'],
    wants: ['Next.js', 'TypeScript'],
  },
  {
    id: 'u2',
    name: '이지은',
    avatar: 'https://picsum.photos/seed/user2/200/200',
    dajeIndex: 92,
    location: '마포구 연남동',
    certifications: {
      worknet: true,
      healthInsurance: false,
      qnet: true,
    },
    skills: ['Next.js', 'React', 'TypeScript'],
    wants: ['영상 편집', '유튜브 기획'],
  },
];

export const MOCK_POSTS: TalentPost[] = [
  {
    id: 'p1',
    userId: 'u1',
    userName: '김태우',
    userAvatar: 'https://picsum.photos/seed/user1/200/200',
    title: '영상 편집 배우고 싶어요',
    description: '유튜브 브이로그부터 쇼츠까지, 프리미어 프로 기초를 배우고 싶습니다. 컷 편집, 자막 작업, 색보정까지 기초부터 차근차근 알려주실 분 찾아요.',
    give: ['축구', '운동'],
    take: ['영상 편집', 'Premiere Pro'],
    location: '서교동',
    distance: '1.2km',
    createdAt: '2시간 전',
    thumbnail: 'https://picsum.photos/seed/video/400/300',
    category: '영상편집',
    tier: '전문가',
    certifications: [
      { type: 'worknet', label: '영상 기획 전문가 과정 수료', detail: '고용노동부 직업훈련 6개월 과정' },
      { type: 'health', label: '방송국 5년 근무자', detail: 'MBC C&I 영상제작팀 경력' },
      { type: 'qnet', label: '멀티미디어콘텐츠제작전문가', detail: '국가기술자격증 보유' }
    ],
    reviews: [
      { id: 'r1', userName: '이지은', userAvatar: 'https://picsum.photos/seed/user2/100/100', rating: 5, content: '설명이 너무 친절해요! 덕분에 첫 브이로그 완성했습니다.', date: '3일 전' },
      { id: 'r2', userName: '박상민', userAvatar: 'https://picsum.photos/seed/user3/100/100', rating: 4, content: '실무 꿀팁이 정말 많아요. 추천합니다.', date: '1주일 전' }
    ]
  },
  {
    id: 'p2',
    userId: 'u2',
    userName: '이지은',
    userAvatar: 'https://picsum.photos/seed/user2/200/200',
    title: '축구 배우고 싶습니다',
    description: '축구 기본기부터 드리블, 슛까지 제대로 배워보고 싶어요. 주말 오전에 같이 운동하며 알려주실 분 계신가요?',
    give: ['Next.js', 'TypeScript'],
    take: ['축구', '스포츠'],
    location: '연남동',
    distance: '0.8km',
    createdAt: '5시간 전',
    thumbnail: 'https://picsum.photos/seed/code/400/300',
    category: '스포츠',
    tier: '고수',
    certifications: [
      { type: 'health', label: 'IT 대기업 3년 근무자', detail: '카카오 프론트엔드 개발팀' },
      { type: 'qnet', label: '정보처리기사', detail: '국가기술자격증 보유' }
    ],
    reviews: [
      { id: 'r3', userName: '김태우', userAvatar: 'https://picsum.photos/seed/user1/100/100', rating: 5, content: '어려운 개념도 쉽게 설명해주셔서 좋았어요.', date: '2일 전' }
    ]
  },
];

export const MOCK_STUDY_ROOMS: StudyRoom[] = [
  {
    id: 's1',
    name: '마포 청년나루',
    address: '서울특별시 마포구 합정동',
    lat: 37.548,
    lng: 126.912,
    features: ['대형 모니터', '고성능 PC', '무료 와이파이'],
    isFree: true,
  },
  {
    id: 's2',
    name: '서울창업허브 공덕',
    address: '서울특별시 마포구 백범로 31길 21',
    lat: 37.544,
    lng: 126.950,
    features: ['넓은 라운지', '회의실', '카페테리아'],
    isFree: true,
  },
];
