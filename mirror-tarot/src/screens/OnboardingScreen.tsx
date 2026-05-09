import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Animated,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { COLORS, TYPOGRAPHY, LAYOUT } from '../constants';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const PAGES = [
  '有些问题，\n你不需要说出口。',
  'Mirror 不是算命师。\n它是一面镜子，\n在你安静的时候，\n映出你已经在想的事。',
  '在开始之前，\n留下三样东西：\n你的名字、你的生日、\n和你此刻的状态。',
];

export default function OnboardingScreen({ navigation }: Props) {
  const [pageIndex, setPageIndex] = useState(0);
  const flatListRef = useRef<FlatList<string>>(null);
  const buttonOpacity = useRef(new Animated.Value(0)).current;
  const buttonTranslate = useRef(new Animated.Value(20)).current;

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setPageIndex(idx);

    if (idx === 2) {
      Animated.parallel([
        Animated.timing(buttonOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(buttonTranslate, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]).start();
    } else {
      buttonOpacity.setValue(0);
      buttonTranslate.setValue(20);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={PAGES}
        renderItem={({ item }) => (
          <View style={styles.page}>
            <Text style={styles.body}>{item}</Text>
          </View>
        )}
        keyExtractor={(_, i) => String(i)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
        getItemLayout={(_, idx) => ({ length: SCREEN_WIDTH, offset: SCREEN_WIDTH * idx, index: idx })}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {PAGES.map((_, i) => <View key={i} style={[styles.dot, i === pageIndex && styles.dotActive]} />)}
        </View>
        {pageIndex === 2 ? (
          <Animated.View style={{ opacity: buttonOpacity, transform: [{ translateY: buttonTranslate }] }}>
            <TouchableOpacity style={styles.startButton} onPress={() => navigation.replace('Register')} activeOpacity={0.85}>
              <Text style={styles.startButtonText}>开始</Text>
            </TouchableOpacity>
          </Animated.View>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  page: {
    width: SCREEN_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  body: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 30,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 64,
    paddingHorizontal: LAYOUT.screenPadding,
    gap: 24,
  },
  dots: { flexDirection: 'row', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 99, backgroundColor: COLORS.goldDim },
  dotActive: { width: 18, backgroundColor: COLORS.gold },
  startButton: {
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: LAYOUT.buttonRadius,
    paddingHorizontal: 40,
    paddingVertical: 12,
  },
  startButtonText: { ...TYPOGRAPHY.h2, color: COLORS.gold, fontSize: 20 },
  placeholder: { height: 50 },
});
