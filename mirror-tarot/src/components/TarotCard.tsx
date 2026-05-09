import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, LAYOUT } from '../constants';
import { toRoman } from '../utils/romanNumerals';

interface Props {
  nameZh: string;
  roman: number;
  isReversed: boolean;
  size?: number;
  flipped?: boolean;
}

export default function TarotCard({
  nameZh,
  roman,
  isReversed,
  size = 170,
}: Props) {
  const cardHeight = size / LAYOUT.cardAspectRatio;

  return (
    <View style={[styles.card, { width: size, height: cardHeight }, isReversed && styles.reversedCard]}>
      <View style={styles.innerFrame} />
      <View style={styles.centerWrap}>
        <Text style={styles.nameText}>{nameZh}</Text>
      </View>
      <Text style={styles.romanText}>· {toRoman(roman)} ·</Text>
      {isReversed ? <Text style={styles.reversedTag}>逆位</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: LAYOUT.cardRadius,
    borderWidth: 1,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.gold,
    shadowOpacity: 0.22,
    shadowRadius: 22,
    overflow: 'hidden',
  },
  reversedCard: {
    transform: [{ rotate: '180deg' }],
  },
  innerFrame: {
    position: 'absolute',
    top: 12,
    right: 12,
    bottom: 12,
    left: 12,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
    borderRadius: 10,
  },
  centerWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  nameText: {
    ...TYPOGRAPHY.cardTitle,
    color: '#F5F0E8',
    textAlign: 'center',
    fontSize: 24,
  },
  romanText: {
    ...TYPOGRAPHY.caption,
    color: '#8A7E6E',
    marginBottom: 20,
    letterSpacing: 2,
  },
  reversedTag: {
    position: 'absolute',
    top: 18,
    right: 18,
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
});
