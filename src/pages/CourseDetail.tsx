import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, BookOpen } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { TopicItem } from '@/components/dashboard/TopicItem';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useStudyData } from '@/hooks/useStudyData';
import { AddTopicModal } from '@/components/modals/AddTopicModal';

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, toggleTopic, deleteTopic, addTopic, deleteCourse, isLoaded } = useStudyData();
  const [showAddTopic, setShowAddTopic] = useState(false);

  const course = courses.find(c => c.id === courseId);

  if (!isLoaded) {
    return (
      <Layout>
        <div className="flex h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      </Layout>
    );
  }

  if (!course) {
    return (
      <Layout>
        <div className="py-12 text-center">
          <p className="text-muted-foreground">Course not found</p>
          <Button variant="link" onClick={() => navigate('/courses')}>
            Back to courses
          </Button>
        </div>
      </Layout>
    );
  }

  const completedTopics = course.topics.filter(t => t.completed).length;
  const progress = course.topics.length > 0 
    ? (completedTopics / course.topics.length) * 100 
    : 0;

  const handleDeleteCourse = () => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      deleteCourse(course.id);
      navigate('/courses');
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/courses')}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </button>

        {/* Course Header */}
        <div className="glass glow-border rounded-xl p-6 animate-fade-in">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div 
                className="flex h-14 w-14 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${course.color}20` }}
              >
                <BookOpen className="h-7 w-7" style={{ color: course.color }} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{course.code}</p>
                <h1 className="text-2xl font-bold text-foreground">{course.name}</h1>
                {course.professor && (
                  <p className="mt-1 text-muted-foreground">{course.professor}</p>
                )}
                <p className="mt-1 text-sm text-muted-foreground">{course.credits} Credits</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleDeleteCourse}
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Overall Progress</span>
              <span className="font-medium text-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress 
              value={progress} 
              className="h-2"
              indicatorClassName="bg-gradient-to-r from-primary to-accent"
            />
            <p className="text-xs text-muted-foreground">
              {completedTopics} of {course.topics.length} topics completed
            </p>
          </div>
        </div>

        {/* Topics Section */}
        <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Topics</h2>
            <Button onClick={() => setShowAddTopic(true)} size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Topic
            </Button>
          </div>

          <div className="space-y-3">
            {course.topics.length > 0 ? (
              course.topics.map((topic, i) => (
                <div key={topic.id} style={{ animationDelay: `${0.05 * i}s` }} className="animate-fade-in">
                  <TopicItem
                    topic={topic}
                    courseColor={course.color}
                    onToggle={() => toggleTopic(course.id, topic.id)}
                    onDelete={() => deleteTopic(course.id, topic.id)}
                  />
                </div>
              ))
            ) : (
              <div className="glass rounded-xl py-12 text-center">
                <p className="text-muted-foreground">No topics yet</p>
                <Button 
                  variant="link" 
                  onClick={() => setShowAddTopic(true)}
                  className="mt-2"
                >
                  Add your first topic
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <AddTopicModal
        isOpen={showAddTopic}
        onClose={() => setShowAddTopic(false)}
        onAdd={(topic) => addTopic(course.id, topic)}
        courseName={course.name}
      />
    </Layout>
  );
}
