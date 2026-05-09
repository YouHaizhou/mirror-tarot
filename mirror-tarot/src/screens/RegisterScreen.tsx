import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList, EmotionType } from '../types';
import { COLORS, TYPOGRAPHY, LAYOUT } from '../constants';
import { saveUser } from '../hooks/useStorage';
import { getZodiacSign, getZodiacName } from '../data/zodiac';
import EmotionPicker from '../components/EmotionPicker';
import BirthdayPicker from '../components/BirthdayPicker';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState({ year: 1998, month: 1, day: 1 });
  const [showBirthdayPicker, setShowBirthdayPicker] = useState(false);
  const [emotion, setEmotion] = useState<EmotionType | undefined>();
  const [note, setNote] = useState('');
  const contentOpacity = useRef(new Animated.Value(1)).current;
  const contentTranslate = useRef(new Animated.Value(0)).current;

  const canNext = step === 0 ? name.trim().length > 0 : step === 1 ? true : !!emotion;
  const birthdayLabel = `${birthday.year}年${birthday.month}月${birthday.day}日 · ${getZodiacName(birthday.month, birthday.day)}`;

  useEffect(() => {
    contentOpacity.setValue(0);
    contentTranslate.setValue(20);
    Animated.parallel([
      Animated.timing(contentOpacity, { toValue: 1, duration: 260, useNativeDriver: true }),
      Animated.timing(contentTranslate, { toValue: 0, duration: 260, useNativeDriver: true }),
    ]).start();
  }, [contentOpacity, contentTranslate, step]);

  const goToStep = (nextStep: number) => {
    Animated.parallel([
      Animated.timing(contentOpacity, { toValue: 0, duration: 180, useNativeDriver: true }),
      Animated.timing(contentTranslate, { toValue: 14, duration: 180, useNativeDriver: true }),
    ]).start(() => setStep(nextStep));
  };

  const handleNext = async () => {
    if (step < 2) {
      goToStep(step + 1);
      return;
    }

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    await saveUser({
      name: name.trim(),
      birthday: `${birthday.year}-${String(birthday.month).padStart(2, '0')}-${String(birthday.day).padStart(2, '0')}`,
      zodiac: getZodiacSign(birthday.month, birthday.day),
      emotion,
      note: note.trim() || undefined,
      createdAt: new Date().toISOString(),
      hasSeenMirrorMoment: false,
    });

    navigation.replace('MirrorMoment');
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Animated.View style={[styles.content, { opacity: contentOpacity, transform: [{ translateY: contentTranslate }] }]}> 
        {step === 0 && (
          <View style={styles.formGroup}>
            <Text style={styles.title}>我叫……</Text>
            <TextInput
              style={styles.input}
              placeholder="输入你的名字"
              placeholderTextColor={COLORS.textMuted}
              value={name}
              onChangeText={setName}
              autoFocus
              maxLength={12}
            />
          </View>
        )}

        {step === 1 && (
          <View style={styles.formGroup}>
            <Text style={styles.title}>我出生在……</Text>
            <TouchableOpacity style={styles.selector} onPress={() => setShowBirthdayPicker(true)}>
              <Text style={styles.selectorText}>{birthdayLabel}</Text>
            </TouchableOpacity>
            <BirthdayPicker
              visible={showBirthdayPicker}
              value={birthday}
              onConfirm={(value) => {
                setBirthday(value);
                setShowBirthdayPicker(false);
              }}
              onCancel={() => setShowBirthdayPicker(false)}
            />
          </View>
        )}

        {step === 2 && (
          <View style={styles.formGroup}>
            <Text style={styles.title}>现在，我感到……</Text>
            <EmotionPicker selected={emotion} onSelect={setEmotion} />
            <TextInput
              style={[styles.input, styles.noteInput]}
              placeholder="（选填）多说一句……"
              placeholderTextColor={COLORS.textMuted}
              value={note}
              onChangeText={setNote}
              multiline
              maxLength={80}
            />
          </View>
        )}
      </Animated.View>

      <View style={styles.footer}>
        {step > 0 && (
          <TouchableOpacity onPress={() => goToStep(step - 1)} activeOpacity={0.85}>
            <Text style={styles.backText}>返回</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.nextButton, !canNext && styles.nextButtonDisabled]}
          disabled={!canNext}
          onPress={() => void handleNext()}
          activeOpacity={0.85}
        >
          <Text style={[styles.nextText, !canNext && styles.nextTextDisabled]}>{step === 2 ? '进入 Mirror' : '继续'}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: LAYOUT.screenPadding,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  formGroup: {
    gap: 24,
  },
  title: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  input: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gold,
    paddingVertical: 10,
    textAlign: 'center',
  },
  noteInput: {
    ...TYPOGRAPHY.body,
    marginTop: 8,
  },
  selector: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gold,
    paddingVertical: 14,
  },
  selectorText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 18,
    paddingBottom: 48,
  },
  backText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
  },
  nextButton: {
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: LAYOUT.buttonRadius,
    paddingHorizontal: 40,
    paddingVertical: 14,
  },
  nextButtonDisabled: {
    borderColor: COLORS.goldDim,
  },
  nextText: {
    ...TYPOGRAPHY.body,
    color: COLORS.gold,
  },
  nextTextDisabled: {
    color: COLORS.textMuted,
  },
});
