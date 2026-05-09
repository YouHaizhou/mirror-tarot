import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Animated, Easing } from 'react-native';
import * as Haptics from 'expo-haptics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { APP_CONFIG, COLORS, TYPOGRAPHY } from '../constants';
import { useDailyReading } from '../hooks/useDailyReading';

type Props = NativeStackScreenProps<RootStackParamList, 'Reading'>;

export default function ReadingScreen({ navigation, route }: Props) {
  const { revealNextReading, isLoading } = useDailyReading();
  const [message, setMessage] = useState('把你的手指放在光圈上。');
  const [progressText, setProgressText] = useState('');
  const holdStartRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const ringScale = useRef(new Animated.Value(1)).current;
  const ringOpacity = useRef(new Animated.Value(0.45)).current;
  const haloScale = useRef(new Animated.Value(1)).current;
  const revealScale = useRef(new Animated.Value(0)).current;
  const revealOpacity = useRef(new Animated.Value(0)).current;
  const outerWave = useRef(new Animated.Value(0.9)).current;
  const outerOpacity = useRef(new Animated.Value(0)).current;
  const flashTwoScale = useRef(new Animated.Value(0)).current;
  const flashTwoOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(ringScale, { toValue: 1.08, duration: 1500, useNativeDriver: true }),
          Animated.timing(ringScale, { toValue: 1, duration: 1500, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(ringOpacity, { toValue: 0.7, duration: 1500, useNativeDriver: true }),
          Animated.timing(ringOpacity, { toValue: 0.45, duration: 1500, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(haloScale, { toValue: 1.18, duration: 1500, useNativeDriver: true }),
          Animated.timing(haloScale, { toValue: 1, duration: 1500, useNativeDriver: true }),
        ]),
      ]),
    ).start();
  }, [haloScale, ringOpacity, ringScale]);

  const onPressIn = async () => {
    if (completedRef.current) return;
    holdStartRef.current = Date.now();
    setMessage('不需要想任何事。安静地停留一会儿。');
    setProgressText('');
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.parallel([
      Animated.timing(ringScale, { toValue: 0.92, duration: 120, useNativeDriver: true }),
      Animated.timing(ringOpacity, { toValue: 0.88, duration: 120, useNativeDriver: true }),
    ]).start();
  };

  const onPressOut = async () => {
    if (completedRef.current) return;

    const holdMs = Date.now() - (holdStartRef.current ?? Date.now());

    if (holdMs < APP_CONFIG.readingHoldMinMs) {
      setMessage('把你的手指放在光圈上。');
      setProgressText('还差一点。');
      Animated.parallel([
        Animated.timing(ringScale, { toValue: 1, duration: 180, useNativeDriver: true }),
        Animated.timing(ringOpacity, { toValue: 0.45, duration: 180, useNativeDriver: true }),
      ]).start();
      return;
    }

    completedRef.current = true;
    setMessage('镜子正在浮现……');
    setProgressText('');
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(ringScale, {
          toValue: 0.12,
          duration: 180,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(ringOpacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(outerOpacity, {
          toValue: 0.85,
          duration: 180,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(outerWave, {
          toValue: 1.9,
          duration: 420,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(outerOpacity, {
          toValue: 0,
          duration: 420,
          useNativeDriver: true,
        }),
        Animated.timing(revealOpacity, {
          toValue: 1,
          duration: 260,
          useNativeDriver: true,
        }),
        Animated.timing(revealScale, {
          toValue: 1,
          duration: 360,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(flashTwoOpacity, {
          toValue: 0.9,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(flashTwoScale, {
          toValue: 1.4,
          duration: 360,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(flashTwoOpacity, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start(async () => {
      const result = await revealNextReading(route.params.mode);
      if (result) {
        navigation.replace('ReadingResult');
      }
    });
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.touchArea} onPressIn={() => void onPressIn()} onPressOut={() => void onPressOut()}>
        <Animated.View style={[styles.halo, { transform: [{ scale: haloScale }] }]} />
        <Animated.View style={[styles.wave, { opacity: outerOpacity, transform: [{ scale: outerWave }] }]} />
        <Animated.View style={[styles.ring, { opacity: ringOpacity, transform: [{ scale: ringScale }] }]} />
        <Animated.View style={[styles.revealFlash, { opacity: revealOpacity, transform: [{ scale: revealScale }] }]} />
        <Animated.View style={[styles.secondaryFlash, { opacity: flashTwoOpacity, transform: [{ scale: flashTwoScale }] }]} />
      </Pressable>
      <Text style={styles.message}>{isLoading ? '镜子正在浮现……' : message}</Text>
      {!!progressText && <Text style={styles.progressText}>{progressText}</Text>}
      <Text style={styles.hint}>至少停留 3 秒</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  touchArea: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  halo: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
  },
  wave: {
    position: 'absolute',
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
  },
  ring: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 1,
    borderColor: COLORS.gold,
    shadowColor: COLORS.gold,
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  revealFlash: {
    position: 'absolute',
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: COLORS.goldGlow,
  },
  secondaryFlash: {
    position: 'absolute',
    width: 164,
    height: 164,
    borderRadius: 82,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
  },
  message: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: 24,
    textAlign: 'center',
    maxWidth: 260,
  },
  progressText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.gold,
    marginTop: 8,
  },
  hint: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: 10,
  },
});
