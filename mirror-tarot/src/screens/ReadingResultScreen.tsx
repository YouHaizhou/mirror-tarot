import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, ScrollView, Text, Animated } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { COLORS, LAYOUT, TYPOGRAPHY } from '../constants';
import { useDailyReading } from '../hooks/useDailyReading';
import ReadingCard from '../components/ReadingCard';
import TarotCard from '../components/TarotCard';
import tarotData from '../data/tarot.json';

type Props = NativeStackScreenProps<RootStackParamList, 'ReadingResult'>;

export default function ReadingResultScreen({ navigation }: Props) {
  const { reading, loadExistingReading } = useDailyReading();
  const [ready, setReady] = useState(false);
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslate = useRef(new Animated.Value(16)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadExistingReading().then(() => setReady(true));
  }, [loadExistingReading]);

  useEffect(() => {
    if (!ready || !reading?.mirrorSentence) return;

    Animated.sequence([
      Animated.parallel([
        Animated.timing(cardOpacity, { toValue: 1, duration: 280, useNativeDriver: true }),
        Animated.timing(cardTranslate, { toValue: 0, duration: 280, useNativeDriver: true }),
      ]),
      Animated.timing(textOpacity, { toValue: 1, duration: 380, useNativeDriver: true }),
    ]).start();
  }, [cardOpacity, cardTranslate, ready, reading?.mirrorSentence, textOpacity]);

  const cardData = useMemo(() => {
    if (!reading) return null;
    return tarotData.cards.find((card) => card.id === reading.currentCardId) ?? null;
  }, [reading]);

  const handleDismiss = useCallback(() => {
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  }, [navigation]);

  if (!ready || !reading || !cardData || !reading.mirrorSentence) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={COLORS.gold} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Animated.View style={{ opacity: cardOpacity, transform: [{ translateY: cardTranslate }] }}>
        <TarotCard
          nameZh={cardData.nameZh}
          roman={cardData.id}
          isReversed={reading.currentIsReversed}
          size={120}
        />
      </Animated.View>
      <Animated.Text style={[styles.position, { opacity: cardOpacity }]}>
        {reading.currentIsReversed ? '逆位' : '正位'}
      </Animated.Text>
      <Animated.View style={[styles.cardWrap, { opacity: textOpacity }]}> 
        <ReadingCard
          mirrorSentence={reading.mirrorSentence}
          connectionSentence={reading.connectionSentence ?? ''}
          ritualSentence={reading.ritualSentence ?? ''}
          onDismiss={handleDismiss}
        />
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: 40,
    paddingBottom: 72,
  },
  position: {
    ...TYPOGRAPHY.caption,
    color: COLORS.gold,
    letterSpacing: 2,
    marginTop: 14,
  },
  cardWrap: {
    width: '100%',
    marginTop: 28,
  },
});
