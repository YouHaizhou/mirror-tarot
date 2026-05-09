import type { RouteProp } from '@react-navigation/native';

export type ZodiacSign =
  | 'aries' | 'taurus' | 'gemini' | 'cancer'
  | 'leo' | 'virgo' | 'libra' | 'scorpio'
  | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export type EmotionType =
  | '平静'
  | '迷茫'
  | '期待'
  | '疲惫'
  | '焦虑'
  | '好奇';

export interface UserProfile {
  name: string;
  birthday: string;
  zodiac: ZodiacSign;
  emotion?: EmotionType;
  note?: string;
  createdAt: string;
  hasSeenMirrorMoment: boolean;
}

export interface TarotCard {
  id: number;
  nameZh: string;
  nameEn: string;
  roman: string;
  isReversed: boolean;
  uprightNarrative: string;
  reversedNarrative: string;
  ritualPool: string[];
  keywords: string[];
}

export interface DailyReading {
  date: string;
  currentCardId: number;
  currentIsReversed: boolean;
  oneLiner: string;
  mirrorSentence?: string;
  connectionSentence?: string;
  ritualSentence?: string;
  readingsCount: number;
  drawnCardIds: number[];
  emotion?: EmotionType;
  isGeminiFallback?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Register: undefined;
  MirrorMoment: undefined;
  Reading: { mode: 'first' | 'again' };
  ReadingResult: undefined;
  Main: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Profile: undefined;
};

export interface FallbackReadings {
  emotionMapping: Record<EmotionType, {
    mirrorStart: string[];
    connectionStart: string[];
    ritualStart: string[];
  }>;
}

export interface AppConfig {
  maxReadingsPerDay: 3;
  mirrorMomentTimeoutMs: number;
  cardAspectRatio: number;
  yearRangePast: number;
  yearRangeUnderage: number;
  readingHoldMinMs: number;
}

export type HomeRoute = RouteProp<MainTabParamList, 'Home'>;
