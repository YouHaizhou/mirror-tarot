import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '../types';
import { COLORS, TYPOGRAPHY, LAYOUT, APP_CONFIG } from '../constants';
import { useDailyReading } from '../hooks/useDailyReading';
import TarotCard from '../components/TarotCard';
import tarotData from '../data/tarot.json';

type Props = BottomTabScreenProps<MainTabParamList, 'Home'>;

function formatDate(date: string) {
  const [, month, day] = date.split('-');
  return `${Number(month)} 月 ${Number(day)} 日`;
}

export default function HomeScreen({ navigation }: Props) {
  const { reading, loadExistingReading } = useDailyReading();
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    loadExistingReading();
  }, [loadExistingReading]);

  const cardData = useMemo(() => {
    if (!reading || reading.readingsCount === 0) return null;
    return tarotData.cards.find((card) => card.id === reading.currentCardId) ?? null;
  }, [reading]);

  const handlePress = useCallback(() => {
    if (reading && reading.readingsCount >= APP_CONFIG.maxReadingsPerDay) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
      return;
    }

    const parentNavigation = navigation.getParent() as any;
    parentNavigation?.navigate('Reading', {
      mode: reading && reading.readingsCount > 0 ? 'again' : 'first',
    });
  }, [navigation, reading]);

  const canReadAgain = !reading || reading.readingsCount < APP_CONFIG.maxReadingsPerDay;
  const dateLabel = formatDate(reading?.date ?? new Date().toISOString().slice(0, 10));

  return (
    <View style={styles.container}>
      <Text style={styles.date}>{dateLabel}</Text>

      <View style={styles.heroArea}>
        {cardData ? (
          <TarotCard
            nameZh={cardData.nameZh}
            roman={cardData.id}
            isReversed={reading?.currentIsReversed ?? false}
            size={200}
          />
        ) : (
          <View style={styles.placeholderCard}>
            <View style={styles.placeholderInner} />
          </View>
        )}
      </View>

      <Text style={styles.oneLiner}>
        {reading?.readingsCount ? reading.oneLiner : '今天的牌还没有浮现。'}
      </Text>

      <TouchableOpacity
        style={[styles.actionButton, !canReadAgain && styles.disabledButton]}
        onPress={handlePress}
        activeOpacity={0.85}
      >
        <Text style={[styles.actionText, !canReadAgain && styles.disabledText]}>
          {!reading || reading.readingsCount === 0 ? '再问一件事' : canReadAgain ? '再来一次' : '今天的指引就到这里'}
        </Text>
      </TouchableOpacity>

      {showToast && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>今天的指引就到这里</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: 60,
    paddingBottom: 96,
  },
  date: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    letterSpacing: 2,
  },
  heroArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    minHeight: 380,
  },
  placeholderCard: {
    width: 200,
    height: 320,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
    backgroundColor: COLORS.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.gold,
    shadowOpacity: 0.2,
    shadowRadius: 24,
  },
  placeholderInner: {
    width: 160,
    height: 280,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
  },
  oneLiner: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    maxWidth: 260,
    marginBottom: 40,
  },
  actionButton: {
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: LAYOUT.buttonRadius,
    paddingHorizontal: 40,
    paddingVertical: 14,
  },
  actionText: {
    ...TYPOGRAPHY.body,
    color: COLORS.gold,
  },
  disabledButton: {
    borderColor: COLORS.goldDim,
  },
  disabledText: {
    color: COLORS.textMuted,
  },
  toast: {
    position: 'absolute',
    bottom: LAYOUT.bottomSafeArea + 10,
    backgroundColor: COLORS.bgCard,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
  },
  toastText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
  },
});
