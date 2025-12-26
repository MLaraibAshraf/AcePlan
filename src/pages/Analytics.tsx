import { Layout } from '@/components/layout/Layout';
import { useStudyData } from '@/hooks/useStudyData';
import { Progress } from '@/components/ui/progress';
import { BarChart3, TrendingUp, Target, Award } from 'lucide-react';

export default function Analytics() {
  const { courses, stats, isLoaded } = useStudyData();

  if (!isLoaded) {
    return (
      <Layout>
        <div className="flex h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      </Layout>
    );
  }

  const coursesWithProgress = courses.map(c => {
    const completed = c.topics.filter(t => t.completed).length;
    const total = c.topics.length;
    return {
      ...c,
      progress: total > 0 ? (completed / total) * 100 : 0,
      completed,
      total,
    };
  }).sort((a, b) => b.progress - a.progress);

  const overallProgress = stats.totalTopics > 0 
    ? (stats.completedTopics / stats.totalTopics) * 100 
    : 0;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="mt-1 text-muted-foreground">
            Track your learning progress and performance
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 animate-slide-up">
          <div className="glass glow-border rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <p className="text-2xl font-bold text-foreground">{Math.round(overallProgress)}%</p>
              </div>
            </div>
          </div>
          
          <div className="glass glow-border rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Topics Mastered</p>
                <p className="text-2xl font-bold text-foreground">{stats.completedTopics}</p>
              </div>
            </div>
          </div>
          
          <div className="glass glow-border rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <BarChart3 className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Study Hours</p>
                <p className="text-2xl font-bold text-foreground">{stats.completedHours}h</p>
              </div>
            </div>
          </div>
          
          <div className="glass glow-border rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                <Award className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Achievements</p>
                <p className="text-2xl font-bold text-foreground">5</p>
              </div>
            </div>
          </div>
        </div>

        {/* Course Progress */}
        <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-xl font-semibold text-foreground mb-6">Course Progress</h2>
          <div className="space-y-6">
            {coursesWithProgress.map((course, i) => (
              <div key={course.id} className="animate-fade-in" style={{ animationDelay: `${0.1 * i}s` }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div 
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: course.color }}
                    />
                    <span className="font-medium text-foreground">{course.name}</span>
                    <span className="text-sm text-muted-foreground">({course.code})</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {course.completed}/{course.total} topics
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <Progress 
                    value={course.progress} 
                    className="flex-1 h-2"
                    indicatorClassName="transition-all duration-700"
                    style={{ '--tw-gradient-from': course.color } as React.CSSProperties}
                  />
                  <span className="w-12 text-right text-sm font-medium text-foreground">
                    {Math.round(course.progress)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="grid gap-6 lg:grid-cols-2 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Weekly Activity</h2>
            <div className="flex items-end justify-between gap-2 h-32">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                const height = [60, 80, 45, 90, 70, 30, 50][i];
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <div 
                      className="w-full rounded-t-md bg-gradient-to-t from-primary to-primary/50 transition-all duration-500"
                      style={{ 
                        height: `${height}%`,
                        animationDelay: `${0.1 * i}s`
                      }}
                    />
                    <span className="text-xs text-muted-foreground">{day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Study Distribution</h2>
            <div className="space-y-4">
              {coursesWithProgress.slice(0, 4).map((course) => (
                <div key={course.id} className="flex items-center gap-3">
                  <div 
                    className="h-4 w-4 rounded"
                    style={{ backgroundColor: course.color }}
                  />
                  <span className="flex-1 text-sm text-foreground">{course.code}</span>
                  <span className="text-sm text-muted-foreground">
                    {course.topics.reduce((acc, t) => acc + t.estimatedHours, 0)}h
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
