import { useState, useCallback } from 'react';
import type { DailyReading, EmotionType, TarotCard } from '../types';
import { loadDaily, saveDaily, today, loadUser } from './useStorage';
import tarotData from '../data/tarot.json';
import { assembleReading } from '../services/readingAssembler';
import { APP_CONFIG } from '../constants';

function drawCard(excludedIds: number[] = []): TarotCard {
  const pool = tarotData.cards.filter((card) => !excludedIds.includes(card.id));
  const source = pool.length > 0 ? pool : tarotData.cards;
  const selected = source[Math.floor(Math.random() * source.length)];
  return {
    ...selected,
    isReversed: Math.random() < 0.5,
  };
}

function createEmptyDaily(): DailyReading {
  const placeholderCard = drawCard();
  return {
    date: today(),
    currentCardId: placeholderCard.id,
    currentIsReversed: placeholderCard.isReversed,
    oneLiner: '',
    readingsCount: 0,
    drawnCardIds: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function useDailyReading() {
  const [reading, setReading] = useState<DailyReading | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const loadExistingReading = useCallback(async () => {
    const existing = await loadDaily();
    if (existing) {
      setReading(existing);
      return existing;
    }
    const empty = createEmptyDaily();
    setReading(empty);
    return empty;
  }, []);

  const revealNextReading = useCallback(async (mode: 'first' | 'again') => {
    setIsLoading(true);
    try {
      const user = await loadUser();
      const existing = (await loadDaily()) ?? createEmptyDaily();

      if (existing.readingsCount >= APP_CONFIG.maxReadingsPerDay) {
        setReading(existing);
        return existing;
      }

      const excludedIds = mode === 'again' ? existing.drawnCardIds : [];
      const card = drawCard(excludedIds);
      const sentences = await assembleReading(card, user?.emotion, user?.note);
      const drawnCardIds = [...existing.drawnCardIds, card.id];
      const next: DailyReading = {
        date: today(),
        currentCardId: card.id,
        currentIsReversed: card.isReversed,
        oneLiner: sentences.oneLiner,
        mirrorSentence: sentences.mirrorSentence,
        connectionSentence: sentences.connectionSentence,
        ritualSentence: sentences.ritualSentence,
        emotion: user?.emotion,
        isGeminiFallback: sentences.isGeminiFallback,
        readingsCount: existing.readingsCount + 1,
        drawnCardIds,
        createdAt: existing.createdAt,
        updatedAt: new Date().toISOString(),
      };

      await saveDaily(next);
      setReading(next);
      return next;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    reading,
    isLoading,
    loadExistingReading,
    revealNextReading,
  };
}
