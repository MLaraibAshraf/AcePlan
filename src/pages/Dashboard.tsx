import { BookOpen, Target, Clock, Flame, Plus } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { CourseCard } from '@/components/dashboard/CourseCard';
import { TopicItem } from '@/components/dashboard/TopicItem';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useStudyData } from '@/hooks/useStudyData';
import { useUserSettings } from '@/hooks/useUserSettings';
import { useState } from 'react';
import { AddCourseModal } from '@/components/modals/AddCourseModal';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { courses, stats, addCourse, toggleTopic, deleteTopic, isLoaded } = useStudyData();
  const { settings } = useUserSettings();
  const [showAddCourse, setShowAddCourse] = useState(false);
  const navigate = useNavigate();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const displayName = settings.name || 'Student';

  if (!isLoaded) {
    return (
      <Layout>
        <div className="flex h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      </Layout>
    );
  }

  const upcomingTopics = courses
    .flatMap(c => c.topics.filter(t => !t.completed).map(t => ({ ...t, courseColor: c.color, courseId: c.id, courseName: c.name })))
    .slice(0, 5);

  const overallProgress = stats.totalTopics > 0 
    ? (stats.completedTopics / stats.totalTopics) * 100 
    : 0;

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">
            {getGreeting()}, <span className="text-gradient">{displayName}</span> 👋
          </h1>
          <p className="mt-2 text-muted-foreground">
            You have {stats.totalTopics - stats.completedTopics} topics remaining. Keep going!
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <StatsCard
            title="Total Courses"
            value={stats.totalCourses}
            subtitle="This semester"
            icon={BookOpen}
          />
          <StatsCard
            title="Topics Completed"
            value={`${stats.completedTopics}/${stats.totalTopics}`}
            subtitle={`${Math.round(overallProgress)}% complete`}
            icon={Target}
          />
          <StatsCard
            title="Study Hours"
            value={`${stats.completedHours}h`}
            subtitle={`of ${stats.totalHours}h planned`}
            icon={Clock}
          />
          <StatsCard
            title="Current Streak"
            value={`${stats.streakDays} days`}
            subtitle="Keep it up!"
            icon={Flame}
            trend={{ value: 15, positive: true }}
          />
        </div>

        {/* Overall Progress */}
        <div className="glass glow-border rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Semester Progress</h2>
              <p className="text-sm text-muted-foreground">
                {stats.completedTopics} of {stats.totalTopics} topics mastered
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-gradient">{Math.round(overallProgress)}%</span>
            </div>
          </div>
          <Progress 
            value={overallProgress} 
            className="mt-4 h-3"
            indicatorClassName="bg-gradient-to-r from-primary to-accent"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Courses Section */}
          <div className="lg:col-span-2 space-y-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Your Courses</h2>
              <Button onClick={() => setShowAddCourse(true)} size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Course
              </Button>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {courses.slice(0, 4).map((course) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onClick={() => navigate(`/courses/${course.id}`)}
                />
              ))}
            </div>
            
            {courses.length > 4 && (
              <Button variant="ghost" onClick={() => navigate('/courses')} className="w-full">
                View all {courses.length} courses
              </Button>
            )}
          </div>

          {/* Upcoming Topics */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-xl font-semibold text-foreground">Up Next</h2>
            <div className="glass rounded-xl p-4 space-y-3">
              {upcomingTopics.length > 0 ? (
                upcomingTopics.map((topic) => (
                  <TopicItem
                    key={topic.id}
                    topic={topic}
                    courseColor={topic.courseColor}
                    onToggle={() => toggleTopic(topic.courseId, topic.id)}
                    onDelete={() => deleteTopic(topic.courseId, topic.id)}
                  />
                ))
              ) : (
                <p className="py-8 text-center text-muted-foreground">
                  All caught up! 🎉
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <AddCourseModal
        isOpen={showAddCourse}
        onClose={() => setShowAddCourse(false)}
        onAdd={addCourse}
      />
    </Layout>
  );
}
