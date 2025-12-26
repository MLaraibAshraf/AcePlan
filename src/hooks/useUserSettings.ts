import { useState, useEffect } from 'react';

interface UserSettings {
  name: string;
  email: string;
  university: string;
  pomodoroWork: number;
  pomodoroShortBreak: number;
  pomodoroLongBreak: number;
  sessionsBeforeLongBreak: number;
}

const SETTINGS_KEY = 'study-planner-settings';

const defaultSettings: UserSettings = {
  name: '',
  email: '',
  university: '',
  pomodoroWork: 25,
  pomodoroShortBreak: 5,
  pomodoroLongBreak: 15,
  sessionsBeforeLongBreak: 4,
};

export function useUserSettings() {
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      setSettings({ ...defaultSettings, ...JSON.parse(stored) });
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    }
  }, [settings, isLoaded]);

  const updateSettings = (updates: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  return { settings, updateSettings, isLoaded };
}
