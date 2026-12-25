import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  loadPreferences,
  loadProfile,
  savePreferences,
  saveProfile,
} from '../services/storage';
import {
  DEFAULT_PREFERENCES,
  DEFAULT_PROFILE,
  type AppPreferences,
  type ReminderSettings,
  type StudentProfile,
  type VisibilityOption,
} from '../types/profile';

interface ProfileContextValue {
  profile: StudentProfile;
  preferences: AppPreferences;
  isLoaded: boolean;
  updateProfile: (next: StudentProfile) => Promise<void>;
  toggleReminder: (key: keyof ReminderSettings) => void;
  setVisibility: (option: VisibilityOption) => void;
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<StudentProfile>(DEFAULT_PROFILE);
  const [preferences, setPreferences] = useState<AppPreferences>(DEFAULT_PREFERENCES);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    Promise.all([loadProfile(), loadPreferences()]).then(([storedProfile, storedPrefs]) => {
      if (isMounted) {
        setProfile(storedProfile);
        setPreferences(storedPrefs);
        setIsLoaded(true);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const updateProfile = useCallback(async (next: StudentProfile) => {
    setProfile(next);
    await saveProfile(next);
  }, []);

  const toggleReminder = useCallback((key: keyof ReminderSettings) => {
    setPreferences((prev) => {
      const next: AppPreferences = {
        ...prev,
        reminders: {
          ...prev.reminders,
          [key]: !prev.reminders[key],
        },
      };
      void savePreferences(next);
      return next;
    });
  }, []);

  const setVisibility = useCallback((option: VisibilityOption) => {
    setPreferences((prev) => {
      const next: AppPreferences = {
        ...prev,
        visibility: option,
      };
      void savePreferences(next);
      return next;
    });
  }, []);

  const value = useMemo<ProfileContextValue>(
    () => ({
      profile,
      preferences,
      isLoaded,
      updateProfile,
      toggleReminder,
      setVisibility,
    }),
    [profile, preferences, isLoaded, updateProfile, toggleReminder, setVisibility],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile(): ProfileContextValue {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider.');
  }
  return context;
}
