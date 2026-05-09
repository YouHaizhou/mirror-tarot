import AsyncStorage from '@react-native-async-storage/async-storage';
import type { UserProfile, DailyReading } from '../types';

const KEYS = {
  user: '@mirror/user',
  daily: '@mirror/daily',
};

export async function loadUser(): Promise<UserProfile | null> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.user);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

export async function saveUser(user: UserProfile): Promise<void> {
  await AsyncStorage.setItem(KEYS.user, JSON.stringify(user));
}

export async function loadDaily(): Promise<DailyReading | null> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.daily);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DailyReading;
    return parsed.date === today() ? parsed : null;
  } catch {
    return null;
  }
}

export async function saveDaily(reading: DailyReading): Promise<void> {
  await AsyncStorage.setItem(KEYS.daily, JSON.stringify(reading));
}

export async function clearAllData(): Promise<void> {
  await AsyncStorage.multiRemove([KEYS.user, KEYS.daily]);
}

export function today(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateAge(birthday: string, referenceDate = new Date()): number {
  const [year, month, day] = birthday.split('-').map(Number);
  let age = referenceDate.getFullYear() - year;
  const hasHadBirthdayThisYear =
    referenceDate.getMonth() + 1 > month ||
    (referenceDate.getMonth() + 1 === month && referenceDate.getDate() >= day);

  if (!hasHadBirthdayThisYear) {
    age -= 1;
  }

  return age;
}
