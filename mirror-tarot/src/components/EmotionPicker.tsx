import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { COLORS, TYPOGRAPHY, LAYOUT } from '../constants';
import type { EmotionType } from '../types';

const EMOTIONS: EmotionType[] = ['平静', '迷茫', '期待', '疲惫', '焦虑', '好奇'];

interface Props {
  selected?: EmotionType;
  onSelect: (emotion: EmotionType) => void;
}

export default function EmotionPicker({ selected, onSelect }: Props) {
  const handleSelect = async (emotion: EmotionType) => {
    await Haptics.selectionAsync();
    onSelect(emotion);
  };

  return (
    <View style={styles.grid}>
      {EMOTIONS.map((emotion) => {
        const isSelected = selected === emotion;
        return (
          <TouchableOpacity
            key={emotion}
            style={[styles.chip, isSelected && styles.chipSelected]}
            onPress={() => void handleSelect(emotion)}
            activeOpacity={0.85}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {emotion}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  chip: {
    width: '48%',
    minHeight: 54,
    borderRadius: LAYOUT.chipRadius,
    borderWidth: 1,
    borderColor: COLORS.goldDim,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.bg,
    paddingHorizontal: 12,
  },
  chipSelected: {
    backgroundColor: COLORS.gold,
    borderColor: COLORS.gold,
    transform: [{ scale: 1.02 }],
  },
  label: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  labelSelected: {
    color: COLORS.bg,
  },
});
