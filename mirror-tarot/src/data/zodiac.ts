import type { ZodiacSign } from '../types';

interface ZodiacRange {
  sign: ZodiacSign;
  nameZh: string;
  emoji: string;
  start: { month: number; day: number };
  end:   { month: number; day: number };
}

const ZODIAC: ZodiacRange[] = [
  { sign: 'aries',       nameZh: '白羊座', emoji: '♈', start: { month: 3, day: 21 }, end: { month: 4, day: 19 } },
  { sign: 'taurus',      nameZh: '金牛座', emoji: '♉', start: { month: 4, day: 20 }, end: { month: 5, day: 20 } },
  { sign: 'gemini',      nameZh: '双子座', emoji: '♊', start: { month: 5, day: 21 }, end: { month: 6, day: 21 } },
  { sign: 'cancer',      nameZh: '巨蟹座', emoji: '♋', start: { month: 6, day: 22 }, end: { month: 7, day: 22 } },
  { sign: 'leo',         nameZh: '狮子座', emoji: '♌', start: { month: 7, day: 23 }, end: { month: 8, day: 22 } },
  { sign: 'virgo',       nameZh: '处女座', emoji: '♍', start: { month: 8, day: 23 }, end: { month: 9, day: 22 } },
  { sign: 'libra',       nameZh: '天秤座', emoji: '♎', start: { month: 9, day: 23 }, end: { month: 10, day: 23 } },
  { sign: 'scorpio',     nameZh: '天蝎座', emoji: '♏', start: { month: 10, day: 24 }, end: { month: 11, day: 22 } },
  { sign: 'sagittarius', nameZh: '射手座', emoji: '♐', start: { month: 11, day: 23 }, end: { month: 12, day: 21 } },
  { sign: 'capricorn',   nameZh: '摩羯座', emoji: '♑', start: { month: 12, day: 22 }, end: { month: 1, day: 19 } },
  { sign: 'aquarius',    nameZh: '水瓶座', emoji: '♒', start: { month: 1, day: 20 }, end: { month: 2, day: 18 } },
  { sign: 'pisces',      nameZh: '双鱼座', emoji: '♓', start: { month: 2, day: 19 }, end: { month: 3, day: 20 } },
];

/**
 * 根据月日返回星座。处理摩羯座跨年情况。
 */
export function getZodiac(month: number, day: number): ZodiacRange {
  // 摩羯座跨年：12月22日–1月19日
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return ZODIAC[9]; // capricorn
  }
  for (const z of ZODIAC) {
    if (z.sign === 'capricorn') continue; // 已处理
    const { start, end } = z;
    if (
      (month === start.month && day >= start.day) ||
      (month === end.month && day <= end.day)
    ) {
      return z;
    }
  }
  return ZODIAC[11]; // pisces fallback
}

export function getZodiacSign(month: number, day: number): ZodiacSign {
  return getZodiac(month, day).sign;
}

export function getZodiacName(month: number, day: number): string {
  return getZodiac(month, day).nameZh;
}

export function getZodiacEmoji(month: number, day: number): string {
  return getZodiac(month, day).emoji;
}
