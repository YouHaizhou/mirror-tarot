import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { COLORS, TYPOGRAPHY, LAYOUT } from '../constants';
import { loadUser, clearAllData } from '../hooks/useStorage';
import { getZodiacName } from '../data/zodiac';
import type { UserProfile, MainTabParamList, RootStackParamList } from '../types';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

type Props = BottomTabScreenProps<MainTabParamList, 'Profile'>;

export default function ProfileScreen({ navigation }: Props) {
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    loadUser().then(setUser);
  }, []);

  const handleClear = () => {
    Alert.alert('重新开始', '这将清除你的所有记录，相当于重新开始。确定吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '确定',
        style: 'destructive',
        onPress: async () => {
          await clearAllData();
          navigation.getParent<import('@react-navigation/native').NavigationProp<RootStackParamList>>()?.reset({
            index: 0,
            routes: [{ name: 'Splash' }],
          });
        },
      },
    ]);
  };

  if (!user) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  const zodiac = getZodiacName(Number(user.birthday.slice(5, 7)), Number(user.birthday.slice(8, 10)));

  return (
    <ScrollView style={styles.bg} contentContainerStyle={styles.container}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.sub}>{zodiac}</Text>
      <Text style={styles.sub}>{user.birthday.replace(/-/g, ' / ')}</Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>此刻状态</Text>
        <Text style={styles.infoValue}>{user.emotion ?? '未设置'}</Text>
        {user.note ? (
          <>
            <View style={styles.divider} />
            <Text style={styles.infoLabel}>多说一句</Text>
            <Text style={styles.infoValue}>{user.note}</Text>
          </>
        ) : null}
      </View>

      <TouchableOpacity style={styles.clearButton} onPress={handleClear} activeOpacity={0.85}>
        <Text style={styles.clearText}>清除数据</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  container: {
    alignItems: 'center',
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: 72,
    paddingBottom: 60,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
  },
  name: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
  },
  sub: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    marginTop: 6,
  },
  infoCard: {
    width: '100%',
    marginTop: 36,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
    backgroundColor: COLORS.bgCard,
  },
  infoLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.gold,
    marginBottom: 8,
    letterSpacing: 2,
  },
  infoValue: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.goldDim,
    marginVertical: 16,
  },
  clearButton: {
    marginTop: 40,
    borderWidth: 1,
    borderColor: COLORS.error,
    borderRadius: 999,
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  clearText: {
    ...TYPOGRAPHY.body,
    color: COLORS.error,
  },
});
