export interface User {
  id: string;
  name: string;
  avatar: string;
  dajeIndex: number;
  location: string;
  certifications: {
    worknet: boolean; // 내일배움카드/국비지원
    healthInsurance: boolean; // 경력직 인증
    qnet: boolean; // 국가기술자격증
  };
  skills: string[];
  wants: string[];
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  content: string;
  date: string;
}

export interface TalentPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  title: string;
  description: string;
  give: string[];
  take: string[];
  location: string;
  distance: string;
  createdAt: string;
  thumbnail?: string;
  category: string;
  reviews?: Review[];
  isPro?: boolean;
  isCertified?: boolean;
  experience?: string;
  detailedExperience?: string;
  education?: string;
  skillsList?: string[];
  introduction?: string;
  certifications?: {
    type: 'worknet' | 'health' | 'qnet';
    label: string;
    detail: string;
  }[];
  tier?: '초보' | '중수' | '고수' | '전문가';
}

export interface StudyRoom {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  features: string[];
  isFree: boolean;
}

export interface Curriculum {
  title: string;
  weeks: {
    week: number;
    topic: string;
    description: string;
    locationRecommendation?: string;
  }[];
}
