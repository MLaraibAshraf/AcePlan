import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Settings2, Target, Coffee, Zap } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { CircularProgress } from '@/components/pomodoro/CircularProgress';
import { SessionStats } from '@/components/pomodoro/SessionStats';
import { useUserSettings } from '@/hooks/useUserSettings';
import { usePomodoroSessions } from '@/hooks/usePomodoroSessions';
import { useStudyData } from '@/hooks/useStudyData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type TimerMode = 'work' | 'shortBreak' | 'longBreak';

export default function Pomodoro() {
  const { settings, updateSettings } = useUserSettings();
  const { sessions, addSession, getTodaySessions, getTotalFocusTime } = usePomodoroSessions();
  const { courses } = useStudyData();
  
  const [mode, setMode] = useState<TimerMode>('work');
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(settings.pomodoroWork * 60);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [showSettings, setShowSettings] = useState(false);

  const getDuration = useCallback((timerMode: TimerMode) => {
    switch (timerMode) {
      case 'work':
        return settings.pomodoroWork * 60;
      case 'shortBreak':
        return settings.pomodoroShortBreak * 60;
      case 'longBreak':
        return settings.pomodoroLongBreak * 60;
    }
  }, [settings]);

  useEffect(() => {
    setTimeLeft(getDuration(mode));
  }, [mode, getDuration]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      handleTimerComplete();
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleTimerComplete = () => {
    if (mode === 'work') {
      addSession({
        courseId: selectedCourseId || undefined,
        topicId: selectedTopicId || undefined,
        duration: settings.pomodoroWork,
        type: 'work',
      });
      
      const newCompletedSessions = completedSessions + 1;
      setCompletedSessions(newCompletedSessions);
      
      toast.success('Focus session complete! Take a break 🎉');
      
      if (newCompletedSessions % settings.sessionsBeforeLongBreak === 0) {
        setMode('longBreak');
      } else {
        setMode('shortBreak');
      }
    } else {
      toast.success('Break is over! Ready to focus? 💪');
      setMode('work');
    }
    
    setTimeLeft(getDuration(mode === 'work' ? 'shortBreak' : 'work'));
  };

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(getDuration(mode));
  };

  const switchMode = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(getDuration(newMode));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((getDuration(mode) - timeLeft) / getDuration(mode)) * 100;
  const todaySessions = getTodaySessions().filter(s => s.type === 'work');
  const todayFocusMinutes = todaySessions.reduce((acc, s) => acc + s.duration, 0);

  const selectedCourse = courses.find(c => c.id === selectedCourseId);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pomodoro Timer</h1>
            <p className="mt-1 text-muted-foreground">
              Stay focused with timed study sessions
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSettings(!showSettings)}
          >
            <Settings2 className="h-5 w-5" />
          </Button>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="glass rounded-xl p-6 animate-scale-in">
            <h3 className="text-lg font-semibold text-foreground mb-4">Timer Settings</h3>
            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <label className="text-sm text-muted-foreground">Work (min)</label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={settings.pomodoroWork}
                  onChange={(e) => updateSettings({ pomodoroWork: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-foreground"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Short Break (min)</label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={settings.pomodoroShortBreak}
                  onChange={(e) => updateSettings({ pomodoroShortBreak: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-foreground"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Long Break (min)</label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={settings.pomodoroLongBreak}
                  onChange={(e) => updateSettings({ pomodoroLongBreak: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-foreground"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Sessions before long break</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={settings.sessionsBeforeLongBreak}
                  onChange={(e) => updateSettings({ sessionsBeforeLongBreak: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-foreground"
                />
              </div>
            </div>
          </div>
        )}

        {/* Mode Selector */}
        <div className="flex justify-center gap-2 animate-slide-up">
          {[
            { mode: 'work' as TimerMode, label: 'Focus', icon: Target },
            { mode: 'shortBreak' as TimerMode, label: 'Short Break', icon: Coffee },
            { mode: 'longBreak' as TimerMode, label: 'Long Break', icon: Zap },
          ].map(({ mode: m, label, icon: Icon }) => (
            <Button
              key={m}
              variant={mode === m ? 'default' : 'secondary'}
              onClick={() => switchMode(m)}
              className="gap-2"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Button>
          ))}
        </div>

        {/* Timer */}
        <div className="flex flex-col items-center gap-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <CircularProgress
            progress={progress}
            size={300}
            strokeWidth={12}
            isBreak={mode !== 'work'}
          >
            <div className="text-center">
              <p className={cn(
                "text-6xl font-bold tracking-tight",
                mode === 'work' ? "text-foreground" : "text-success"
              )}>
                {formatTime(timeLeft)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground uppercase tracking-wide">
                {mode === 'work' ? 'Focus Time' : mode === 'shortBreak' ? 'Short Break' : 'Long Break'}
              </p>
            </div>
          </CircularProgress>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <Button
              variant="secondary"
              size="icon"
              onClick={resetTimer}
              className="h-12 w-12 rounded-full"
            >
              <RotateCcw className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              onClick={toggleTimer}
              className={cn(
                "h-16 w-16 rounded-full text-lg",
                isRunning && "bg-destructive hover:bg-destructive/90"
              )}
            >
              {isRunning ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
            </Button>
            <div className="h-12 w-12" /> {/* Spacer for symmetry */}
          </div>

          {/* Course/Topic Selection */}
          {mode === 'work' && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Select value={selectedCourseId} onValueChange={(v) => {
                setSelectedCourseId(v);
                setSelectedTopicId('');
              }}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select course (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">No course</SelectItem>
                  {courses.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {selectedCourse && selectedCourse.topics.length > 0 && (
                <Select value={selectedTopicId} onValueChange={setSelectedTopicId}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select topic (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">No topic</SelectItem>
                    {selectedCourse.topics.filter(t => !t.completed).map(t => (
                      <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="glass glow-border rounded-xl p-5 text-center">
            <p className="text-4xl font-bold text-gradient">{todaySessions.length}</p>
            <p className="mt-1 text-sm text-muted-foreground">Sessions Today</p>
          </div>
          <div className="glass glow-border rounded-xl p-5 text-center">
            <p className="text-4xl font-bold text-foreground">{todayFocusMinutes}</p>
            <p className="mt-1 text-sm text-muted-foreground">Minutes Focused</p>
          </div>
          <div className="glass glow-border rounded-xl p-5 text-center">
            <p className="text-4xl font-bold text-foreground">{completedSessions}</p>
            <p className="mt-1 text-sm text-muted-foreground">This Session</p>
          </div>
        </div>

        {/* Weekly Graph */}
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <SessionStats sessions={sessions} />
        </div>
      </div>
    </Layout>
  );
}
