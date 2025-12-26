import { PomodoroSession } from '@/hooks/usePomodoroSessions';
import { format, subDays } from 'date-fns';

interface SessionStatsProps {
  sessions: PomodoroSession[];
}

export function SessionStats({ sessions }: SessionStatsProps) {
  // Get last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    return {
      date,
      label: format(date, 'EEE'),
      sessions: sessions.filter(
        s => format(new Date(s.completedAt), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd') && s.type === 'work'
      ),
    };
  });

  const maxSessions = Math.max(...last7Days.map(d => d.sessions.length), 1);

  return (
    <div className="glass rounded-xl p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Focus Sessions</h3>
      <div className="flex items-end justify-between gap-2 h-32">
        {last7Days.map((day, i) => {
          const height = (day.sessions.length / maxSessions) * 100;
          const isToday = format(day.date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex flex-col items-center justify-end h-24">
                {day.sessions.length > 0 && (
                  <span className="text-xs font-medium text-primary mb-1">
                    {day.sessions.length}
                  </span>
                )}
                <div
                  className={cn(
                    "w-full rounded-t-md transition-all duration-500",
                    isToday
                      ? "bg-gradient-to-t from-primary to-primary/50"
                      : "bg-muted-foreground/30"
                  )}
                  style={{ height: `${Math.max(height, day.sessions.length > 0 ? 10 : 0)}%` }}
                />
              </div>
              <span className={cn(
                "text-xs",
                isToday ? "text-primary font-medium" : "text-muted-foreground"
              )}>
                {day.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { cn } from '@/lib/utils';
