import { useState, useEffect } from 'react';

export interface PomodoroSession {
  id: string;
  courseId?: string;
  topicId?: string;
  duration: number;
  type: 'work' | 'break';
  completedAt: string;
}

const SESSIONS_KEY = 'study-planner-pomodoro-sessions';

export function usePomodoroSessions() {
  const [sessions, setSessions] = useState<PomodoroSession[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(SESSIONS_KEY);
    if (stored) {
      setSessions(JSON.parse(stored));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
    }
  }, [sessions, isLoaded]);

  const addSession = (session: Omit<PomodoroSession, 'id' | 'completedAt'>) => {
    const newSession: PomodoroSession = {
      ...session,
      id: Date.now().toString(),
      completedAt: new Date().toISOString(),
    };
    setSessions(prev => [...prev, newSession]);
    return newSession;
  };

  const getTodaySessions = () => {
    const today = new Date().toDateString();
    return sessions.filter(s => new Date(s.completedAt).toDateString() === today);
  };

  const getWeekSessions = () => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return sessions.filter(s => new Date(s.completedAt) >= weekAgo);
  };

  const getTotalFocusTime = () => {
    return sessions
      .filter(s => s.type === 'work')
      .reduce((acc, s) => acc + s.duration, 0);
  };

  return {
    sessions,
    addSession,
    getTodaySessions,
    getWeekSessions,
    getTotalFocusTime,
    isLoaded,
  };
}
