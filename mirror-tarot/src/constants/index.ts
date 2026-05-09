export const COLORS = {
  bg: '#0D0D0D',
  bgDeep: '#090909',
  bgCard: '#1A1A1A',
  gold: '#C9A96E',
  goldDim: 'rgba(201,169,110,0.28)',
  goldGlow: 'rgba(201,169,110,0.12)',
  textPrimary: 'rgba(255,255,255,0.72)',
  textSecondary: 'rgba(255,255,255,0.6)',
  textMuted: 'rgba(255,255,255,0.35)',
  overlay: 'rgba(13,13,13,0.88)',
  error: '#C86A6A',
} as const;

const DISPLAY_FONT = 'Georgia';
const BODY_FONT = 'System';

export const TYPOGRAPHY = {
  h1: { fontFamily: DISPLAY_FONT, fontSize: 32, fontWeight: '400' as const, lineHeight: 40 },
  h2: { fontFamily: DISPLAY_FONT, fontSize: 24, fontWeight: '400' as const, lineHeight: 32 },
  h3: { fontFamily: BODY_FONT, fontSize: 18, fontWeight: '400' as const, lineHeight: 28 },
  body: { fontFamily: BODY_FONT, fontSize: 15, fontWeight: '400' as const, lineHeight: 26 },
  bodySmall: { fontFamily: BODY_FONT, fontSize: 13, fontWeight: '400' as const, lineHeight: 20 },
  caption: { fontFamily: BODY_FONT, fontSize: 11, fontWeight: '400' as const, lineHeight: 16 },
  cardTitle: { fontFamily: DISPLAY_FONT, fontSize: 22, fontWeight: '400' as const, lineHeight: 28 },
} as const;

export const LAYOUT = {
  cardRadius: 12,
  buttonRadius: 999,
  chipRadius: 999,
  bottomSafeArea: 92,
  cardAspectRatio: 280 / 448,
  screenPadding: 24,
} as const;

export const APP_CONFIG = {
  maxReadingsPerDay: 3,
  mirrorMomentTimeoutMs: 8_000,
  yearRangePast: 80,
  yearRangeUnderage: 13,
  readingHoldMinMs: 3_000,
} as const;
