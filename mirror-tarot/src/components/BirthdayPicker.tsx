import React, { useRef, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { COLORS, TYPOGRAPHY, APP_CONFIG } from '../constants';

interface Props {
  visible: boolean;
  value: { year: number; month: number; day: number };
  onConfirm: (value: { year: number; month: number; day: number }) => void;
  onCancel: () => void;
}

const ITEM_HEIGHT = 44;
const VISIBLE_ITEMS = 5;
const currentYear = new Date().getFullYear();
const YEAR_START = currentYear - APP_CONFIG.yearRangePast;
const YEAR_END = currentYear - APP_CONFIG.yearRangeUnderage;
const YEAR_DEFAULT = 1998;
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

const YEARS = Array.from({ length: YEAR_END - YEAR_START + 1 }, (_, i) => YEAR_START + i);

function WheelList({
  data,
  selected,
  onSelect,
}: {
  data: number[];
  selected: number;
  onSelect: (v: number) => void;
}) {
  const listRef = useRef<FlatList>(null);
  const index = Math.max(0, data.indexOf(selected));

  useEffect(() => {
    const timer = setTimeout(() => {
      listRef.current?.scrollToIndex({ index, animated: false, viewPosition: 0.5 });
    }, 50);
    return () => clearTimeout(timer);
  }, [index]);

  const onScrollEnd = useCallback((e: any) => {
    const y = e.nativeEvent.contentOffset.y;
    const idx = Math.round(y / ITEM_HEIGHT);
    const clamped = Math.max(0, Math.min(idx, data.length - 1));
    onSelect(data[clamped]);
  }, [data, onSelect]);

  return (
    <FlatList
      ref={listRef}
      data={data}
      renderItem={({ item }) => (
        <View style={styles.wheelItem}>
          <Text style={[styles.wheelText, item === selected && styles.wheelTextSelected]}>{item}</Text>
        </View>
      )}
      keyExtractor={(item) => String(item)}
      showsVerticalScrollIndicator={false}
      snapToInterval={ITEM_HEIGHT}
      decelerationRate="fast"
      onMomentumScrollEnd={onScrollEnd}
      getItemLayout={(_, idx) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * idx, index: idx })}
      style={styles.wheel}
      contentContainerStyle={{ paddingVertical: ITEM_HEIGHT * Math.floor(VISIBLE_ITEMS / 2) }}
    />
  );
}

export default function BirthdayPicker({ visible, value, onConfirm, onCancel }: Props) {
  const [year, setYear] = React.useState(value.year || YEAR_DEFAULT);
  const [month, setMonth] = React.useState(value.month || 1);
  const [day, setDay] = React.useState(value.day || 1);

  useEffect(() => {
    if (visible) {
      setYear(value.year || YEAR_DEFAULT);
      setMonth(value.month || 1);
      setDay(value.day || 1);
    }
  }, [visible, value]);

  const maxDay = daysInMonth(year, month);
  const days = Array.from({ length: maxDay }, (_, i) => i + 1);
  const safeDay = Math.min(day, maxDay);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onCancel}>
              <Text style={styles.cancelText}>取消</Text>
            </TouchableOpacity>
            <Text style={styles.title}>选择生日</Text>
            <TouchableOpacity onPress={() => onConfirm({ year, month, day: safeDay })}>
              <Text style={styles.confirmText}>确定</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.selectionRow} />
          <View style={styles.pickerRow}>
            <WheelList data={YEARS} selected={year} onSelect={setYear} />
            <WheelList data={MONTHS} selected={month} onSelect={setMonth} />
            <WheelList data={days} selected={safeDay} onSelect={setDay} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: COLORS.bgCard,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 36,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.goldDim,
  },
  title: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  cancelText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
  },
  confirmText: {
    ...TYPOGRAPHY.body,
    color: COLORS.gold,
  },
  selectionRow: {
    position: 'absolute',
    left: 24,
    right: 24,
    top: 78 + ITEM_HEIGHT * 2,
    height: ITEM_HEIGHT,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.goldDim,
    borderRadius: 8,
  },
  pickerRow: {
    flexDirection: 'row',
    height: ITEM_HEIGHT * VISIBLE_ITEMS,
    paddingTop: 12,
  },
  wheel: {
    flex: 1,
  },
  wheelItem: {
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wheelText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
  },
  wheelTextSelected: {
    color: COLORS.gold,
    fontSize: 18,
  },
});
