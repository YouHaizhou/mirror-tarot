import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, TYPOGRAPHY, LAYOUT } from '../constants';

interface Props {
  mirrorSentence: string;
  connectionSentence: string;
  ritualSentence: string;
  onDismiss: () => void;
  dismissed?: boolean;
}

export default function ReadingCard({
  mirrorSentence,
  connectionSentence,
  ritualSentence,
  onDismiss,
  dismissed,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.mirrorSentence}>{mirrorSentence}</Text>

      <Text style={styles.connectionSentence}>{connectionSentence}</Text>

      <View style={styles.ritualRow}>
        <View style={styles.diamond} />
        <Text style={styles.ritualSentence}>{ritualSentence}</Text>
      </View>

      {!dismissed && (
        <TouchableOpacity style={styles.button} onPress={onDismiss} activeOpacity={0.85}>
          <Text style={styles.buttonText}>收下这句话</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bg,
    paddingBottom: 10,
  },
  mirrorSentence: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 34,
    marginBottom: 28,
  },
  connectionSentence: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 28,
    marginBottom: 28,
  },
  ritualRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 40,
  },
  diamond: {
    width: 6,
    height: 6,
    marginTop: 9,
    backgroundColor: COLORS.gold,
    transform: [{ rotate: '45deg' }],
  },
  ritualSentence: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.gold,
    lineHeight: 24,
    flex: 1,
  },
  button: {
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: LAYOUT.buttonRadius,
    paddingHorizontal: 40,
    paddingVertical: 14,
  },
  buttonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.gold,
  },
});
