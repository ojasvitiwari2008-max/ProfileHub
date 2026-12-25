import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  DEFAULT_PREFERENCES,
  DEFAULT_PROFILE,
  type AppPreferences,
  type StudentProfile,
} from '../types/profile';
import type { ThemeMode } from '../theme/tokens';

const STORAGE_KEYS = {
  PROFILE: '@profilehub/student_profile_v1',
  THEME: '@profilehub/theme_mode_v1',
  PREFERENCES: '@profilehub/app_preferences_v1',
} as const;

export async function loadProfile(): Promise<StudentProfile> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return DEFAULT_PROFILE;

    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    const year = parsed.academicYear;

    return {
      fullName:
        typeof parsed.fullName === 'string' && parsed.fullName.trim().length > 0
          ? parsed.fullName
          : DEFAULT_PROFILE.fullName,
      college:
        typeof parsed.college === 'string' && parsed.college.trim().length > 0
          ? parsed.college
          : DEFAULT_PROFILE.college,
      academicYear:
        year === '1st' || year === '2nd' || year === '3rd' || year === '4th'
          ? year
          : DEFAULT_PROFILE.academicYear,
      major: typeof parsed.major === 'string' ? parsed.major : DEFAULT_PROFILE.major,
      email: typeof parsed.email === 'string' ? parsed.email : DEFAULT_PROFILE.email,
      studentId:
        typeof parsed.studentId === 'string' ? parsed.studentId : DEFAULT_PROFILE.studentId,
      customAvatarUri:
        typeof parsed.customAvatarUri === 'string' ? parsed.customAvatarUri : null,
      skills: Array.isArray(parsed.skills)
        ? parsed.skills.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        : DEFAULT_PROFILE.skills,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function saveProfile(profile: StudentProfile): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch {
    throw new Error('Unable to save profile locally.');
  }
}

export async function loadThemeMode(): Promise<ThemeMode> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
    return stored === 'dark' || stored === 'light' ? stored : 'light';
  } catch {
    return 'light';
  }
}

export async function saveThemeMode(mode: ThemeMode): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.THEME, mode);
  } catch {
    // Non-fatal persistence error
  }
}

export async function loadPreferences(): Promise<AppPreferences> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.PREFERENCES);
    if (!raw) return DEFAULT_PREFERENCES;

    const parsed = JSON.parse(raw) as Partial<AppPreferences>;
    const vis = parsed.visibility;

    return {
      visibility:
        vis === 'recruiters' || vis === 'directory' || vis === 'private'
          ? vis
          : DEFAULT_PREFERENCES.visibility,
      reminders: {
        termUpdates:
          typeof parsed.reminders?.termUpdates === 'boolean'
            ? parsed.reminders.termUpdates
            : DEFAULT_PREFERENCES.reminders.termUpdates,
        skillSuggestions:
          typeof parsed.reminders?.skillSuggestions === 'boolean'
            ? parsed.reminders.skillSuggestions
            : DEFAULT_PREFERENCES.reminders.skillSuggestions,
        applicationDeadlines:
          typeof parsed.reminders?.applicationDeadlines === 'boolean'
            ? parsed.reminders.applicationDeadlines
            : DEFAULT_PREFERENCES.reminders.applicationDeadlines,
        emailDigest:
          typeof parsed.reminders?.emailDigest === 'boolean'
            ? parsed.reminders.emailDigest
            : DEFAULT_PREFERENCES.reminders.emailDigest,
      },
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export async function savePreferences(preferences: AppPreferences): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(preferences));
  } catch {
    // Non-fatal persistence error
  }
}
