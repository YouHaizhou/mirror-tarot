import type { TarotCard, EmotionType } from '../types';
import { requestGeminiReading } from './gemini';
import tarotData from '../data/tarot.json';

interface ReadingSentences {
  oneLiner: string;
  mirrorSentence: string;
  connectionSentence: string;
  ritualSentence: string;
  isGeminiFallback: boolean;
}

type RawEmotionKey = keyof typeof tarotData.fallbackReadings.emotionMapping;
type MappingValue = (typeof tarotData.fallbackReadings.emotionMapping)[RawEmotionKey];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function normalizeEmotion(emotion?: EmotionType): RawEmotionKey {
  const allowed: RawEmotionKey[] = ['平静', '迷茫', '期待', '疲惫'];
  if (emotion && allowed.includes(emotion as RawEmotionKey)) {
    return emotion as RawEmotionKey;
  }
  return '平静';
}

function buildFallbackMapping(emotion: EmotionType | undefined): MappingValue {
  const key = normalizeEmotion(emotion);
  const base = tarotData.fallbackReadings.emotionMapping[key];

  if (emotion === '焦虑') {
    return {
      mirrorStart: ['你的心跳可能比平时快一点。', '有一种不安，在皮肤下面。'],
      connectionStart: ['你抽到的这张牌，说的是那些看不见但感觉得到的东西。'],
    };
  }

  if (emotion === '好奇') {
    return {
      mirrorStart: ['你打开 Mirror，想知道点什么。', '有一种轻轻拉你的力量。'],
      connectionStart: ['你抽到的这张牌，恰好是最喜欢好奇心的一张。'],
    };
  }

  return base;
}

function assembleLocal(card: TarotCard, emotion?: EmotionType): ReadingSentences {
  const mapping = buildFallbackMapping(emotion);
  const narrative = card.isReversed ? card.reversedNarrative : card.uprightNarrative;
  const oneLiner = pick<string>(mapping.mirrorStart);
  const mirrorSentence = oneLiner;
  const connectionSentence = `${pick<string>(mapping.connectionStart)} ${narrative}`;
  const ritualSentence = pick<string>(card.ritualPool);

  return {
    oneLiner,
    mirrorSentence,
    connectionSentence,
    ritualSentence,
    isGeminiFallback: true,
  };
}

export async function assembleReading(
  card: TarotCard,
  emotion?: EmotionType,
  extraNote?: string,
): Promise<ReadingSentences> {
  const geminiResult = await requestGeminiReading(card, normalizeEmotion(emotion) as EmotionType, extraNote);
  if (geminiResult) {
    return {
      ...geminiResult,
      oneLiner: geminiResult.mirrorSentence,
      isGeminiFallback: false,
    };
  }
  return assembleLocal(card, emotion);
}

export function assembleLocalReading(card: TarotCard, emotion?: EmotionType): ReadingSentences {
  return assembleLocal(card, emotion);
}
