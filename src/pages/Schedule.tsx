import { useState } from 'react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus, Clock } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useStudyData } from '@/hooks/useStudyData';
import { cn } from '@/lib/utils';

export default function Schedule() {
  const { courses, sessions, addSession, toggleSession, isLoaded } = useStudyData();
  const [currentDate, setCurrentDate] = useState(new Date());

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const timeSlots = Array.from({ length: 12 }, (_, i) => `${i + 8}:00`);

  if (!isLoaded) {
    return (
      <Layout>
        <div className="flex h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      </Layout>
    );
  }

  const getSessionsForDay = (date: Date) => {
    return sessions.filter(s => isSameDay(new Date(s.date), date));
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Schedule</h1>
            <p className="mt-1 text-muted-foreground">
              Plan your study sessions
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Session
          </Button>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between glass rounded-xl p-4 animate-slide-up">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setCurrentDate(addDays(currentDate, -7))}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h2 className="text-lg font-semibold text-foreground">
            {format(weekStart, 'MMMM yyyy')}
          </h2>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setCurrentDate(addDays(currentDate, 7))}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Calendar Grid */}
        <div className="glass rounded-xl overflow-hidden animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {/* Day Headers */}
          <div className="grid grid-cols-8 border-b border-border">
            <div className="p-3 text-center text-sm font-medium text-muted-foreground">
              <Clock className="h-4 w-4 mx-auto" />
            </div>
            {weekDays.map((day) => (
              <div 
                key={day.toISOString()} 
                className={cn(
                  "p-3 text-center border-l border-border",
                  isSameDay(day, new Date()) && "bg-primary/5"
                )}
              >
                <p className="text-xs text-muted-foreground">{format(day, 'EEE')}</p>
                <p className={cn(
                  "mt-1 text-lg font-semibold",
                  isSameDay(day, new Date()) ? "text-primary" : "text-foreground"
                )}>
                  {format(day, 'd')}
                </p>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          <div className="max-h-[500px] overflow-y-auto">
            {timeSlots.map((time) => (
              <div key={time} className="grid grid-cols-8 border-b border-border/50 last:border-0">
                <div className="p-2 text-center text-xs text-muted-foreground">
                  {time}
                </div>
                {weekDays.map((day) => {
                  const daySessions = getSessionsForDay(day);
                  const sessionAtTime = daySessions.find(s => s.startTime === time);
                  const course = sessionAtTime ? courses.find(c => c.id === sessionAtTime.courseId) : null;
                  
                  return (
                    <div 
                      key={`${day.toISOString()}-${time}`}
                      className={cn(
                        "min-h-[48px] border-l border-border/50 p-1 transition-colors hover:bg-muted/30 cursor-pointer",
                        isSameDay(day, new Date()) && "bg-primary/5"
                      )}
                    >
                      {sessionAtTime && course && (
                        <div 
                          className="h-full rounded-md p-1.5 text-xs"
                          style={{ 
                            backgroundColor: `${course.color}20`,
                            borderLeft: `3px solid ${course.color}`
                          }}
                          onClick={() => toggleSession(sessionAtTime.id)}
                        >
                          <p className="font-medium text-foreground truncate">{course.code}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 sm:grid-cols-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-muted-foreground">This Week</p>
            <p className="mt-1 text-2xl font-bold text-foreground">
              {sessions.filter(s => weekDays.some(d => isSameDay(new Date(s.date), d))).length}
            </p>
            <p className="text-xs text-muted-foreground">study sessions</p>
          </div>
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-muted-foreground">Focus Time</p>
            <p className="mt-1 text-2xl font-bold text-gradient">12h</p>
            <p className="text-xs text-muted-foreground">planned this week</p>
          </div>
          <div className="glass rounded-xl p-4">
            <p className="text-sm text-muted-foreground">Busiest Day</p>
            <p className="mt-1 text-2xl font-bold text-foreground">Tuesday</p>
            <p className="text-xs text-muted-foreground">4 sessions scheduled</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
