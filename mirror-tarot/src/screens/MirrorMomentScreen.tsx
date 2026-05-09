import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, TouchableWithoutFeedback, Animated, Easing } from 'react-native';
import * as Haptics from 'expo-haptics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList, EmotionType, UserProfile } from '../types';
import { COLORS, TYPOGRAPHY, APP_CONFIG } from '../constants';
import { calculateAge, loadUser, saveUser } from '../hooks/useStorage';
import { getZodiacName } from '../data/zodiac';

type Props = NativeStackScreenProps<RootStackParamList, 'MirrorMoment'>;

const observations: Record<EmotionType, string> = {
  '迷茫': '你能来到这里，说明你已经在找了',
  '焦虑': '真正不在乎的人不会焦虑',
  '疲惫': '累是因为你在乎',
  '期待': '期待说明你知道自己想要什么',
  '好奇': '好奇是所有答案的起点',
  '平静': '平静本身就是一种力量',
};

const affirmations: Record<EmotionType, string> = {
  '迷茫': '这本身就不是迷茫的人会做的事',
  '焦虑': '你的心比你以为的更清楚方向',
  '疲惫': '休息也是往前走的一种方式',
  '期待': '你所期待的，也在寻找你',
  '好奇': '保持好奇，答案会自己靠近',
  '平静': '你不需要被修复，你只需要被看见',
};

const revealSchedule = [0, 700, 1400, 2400, 3600, 4700];

function buildLines(user: UserProfile): string[] {
  const emotion = user.emotion ?? '平静';
  const age = calculateAge(user.birthday);
  const month = Number(user.birthday.slice(5, 7));
  const day = Number(user.birthday.slice(8, 10));
  const zodiac = getZodiacName(month, day).replace('座', '');

  return [
    `${user.name}，`,
    `${age} 岁的${zodiac}，`,
    `此刻你说自己“${emotion}”。`,
    `但${observations[emotion]}。`,
    `${affirmations[emotion]}。`,
    '准备好了吗？',
  ];
}

function TypeLine({ text, opacity, style }: { text: string; opacity: Animated.Value; style?: any }) {
  return <Animated.Text style={[style, { opacity }]}>{text}</Animated.Text>;
}

export default function MirrorMomentScreen({ navigation }: Props) {
  const [user, setUser] = React.useState<UserProfile | null>(null);
  const fadeOut = useRef(new Animated.Value(1)).current;
  const glowScale = useRef(new Animated.Value(1)).current;
  const glowOpacity = useRef(new Animated.Value(0.35)).current;
  const lineOpacities = useRef(Array.from({ length: 6 }, () => new Animated.Value(0))).current;
  const hintOpacity = useRef(new Animated.Value(0)).current;
  const hintTranslate = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    loadUser().then(setUser);
  }, []);

  const lines = useMemo(() => (user ? buildLines(user) : []), [user]);

  const goNext = useCallback(async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (user && !user.hasSeenMirrorMoment) {
      await saveUser({ ...user, hasSeenMirrorMoment: true });
    }

    Animated.timing(fadeOut, {
      toValue: 0,
      duration: 500,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start(() => navigation.replace('Main'));
  }, [fadeOut, navigation, user]);

  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(glowScale, { toValue: 1.15, duration: 1800, useNativeDriver: true }),
          Animated.timing(glowScale, { toValue: 1, duration: 1800, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(glowOpacity, { toValue: 0.65, duration: 1800, useNativeDriver: true }),
          Animated.timing(glowOpacity, { toValue: 0.35, duration: 1800, useNativeDriver: true }),
        ]),
      ]),
    ).start();
  }, [glowOpacity, glowScale]);

  useEffect(() => {
    if (!user || lines.length === 0) return;

    const timers = revealSchedule.map((delay, index) =>
      setTimeout(() => {
        void Haptics.selectionAsync();
        Animated.timing(lineOpacities[index], {
          toValue: 1,
          duration: index < 3 ? 420 : 560,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }).start();
      }, delay),
    );

    const hintTimer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(hintOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(hintTranslate, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    }, 6100);

    const autoExitTimer = setTimeout(goNext, APP_CONFIG.mirrorMomentTimeoutMs);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(hintTimer);
      clearTimeout(autoExitTimer);
    };
  }, [goNext, hintOpacity, hintTranslate, lineOpacities, lines, user]);

  return (
    <TouchableWithoutFeedback onPress={() => void goNext()}>
      <Animated.View style={[styles.container, { opacity: fadeOut }]}> 
        <Animated.View style={[styles.glowOuter, { opacity: glowOpacity, transform: [{ scale: glowScale }] }]} />
        <View style={styles.copyWrap}>
          {lines.map((line, index) => (
            <TypeLine
              key={`${line}-${index}`}
              text={line}
              opacity={lineOpacities[index]}
              style={[
                styles.line,
                index === 0 && styles.nameLine,
                index === 3 && styles.breakLine,
                index === 5 && styles.readyText,
              ]}
            />
          ))}
        </View>
        <Animated.View style={[styles.bottomArea, { opacity: hintOpacity, transform: [{ translateY: hintTranslate }] }]}> 
          <Animated.View style={[styles.touchDot, { transform: [{ scale: glowScale }] }]} />
          <Text style={styles.hint}>轻触屏幕</Text>
        </Animated.View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  glowOuter: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: COLORS.gold,
    top: '18%',
  },
  copyWrap: {
    alignItems: 'center',
    gap: 10,
    maxWidth: 320,
  },
  line: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  nameLine: {
    ...TYPOGRAPHY.h2,
    color: COLORS.gold,
  },
  breakLine: {
    marginTop: 14,
  },
  readyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: 24,
  },
  bottomArea: {
    position: 'absolute',
    bottom: 90,
    alignItems: 'center',
  },
  touchDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.gold,
    marginBottom: 14,
  },
  hint: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    letterSpacing: 2,
  },
});
