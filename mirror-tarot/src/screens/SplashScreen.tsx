import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { COLORS, TYPOGRAPHY } from '../constants';
import { loadUser } from '../hooks/useStorage';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  const glow = useRef(new Animated.Value(0)).current;
  const title = useRef(new Animated.Value(0)).current;
  const titleTranslate = useRef(new Animated.Value(8)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(glow, {
          toValue: 1,
          duration: 1200,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(title, {
          toValue: 1,
          duration: 1200,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(titleTranslate, {
          toValue: 0,
          duration: 1200,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(1100),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start(async () => {
      const user = await loadUser();
      if (!user) {
        navigation.replace('Onboarding');
        return;
      }
      if (!user.hasSeenMirrorMoment) {
        navigation.replace('MirrorMoment');
        return;
      }
      navigation.replace('Main');
    });
  }, [glow, title, titleTranslate, opacity, navigation]);

  return (
    <Animated.View style={[styles.container, { opacity }]}> 
      <Animated.View style={[styles.line, { opacity: glow, transform: [{ scaleX: glow }] }]} />
      <Animated.Text style={[styles.title, { opacity: title, transform: [{ translateY: titleTranslate }] }]}>Mirror</Animated.Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: 200,
    height: 1,
    backgroundColor: COLORS.gold,
    marginBottom: 18,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.gold,
    letterSpacing: 2,
  },
});
