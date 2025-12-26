import { MoreVertical, BookOpen } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Course } from '@/types/study';
import { cn } from '@/lib/utils';

interface CourseCardProps {
  course: Course;
  onClick?: () => void;
}

export function CourseCard({ course, onClick }: CourseCardProps) {
  const completedTopics = course.topics.filter(t => t.completed).length;
  const progress = course.topics.length > 0 
    ? (completedTopics / course.topics.length) * 100 
    : 0;

  return (
    <div
      onClick={onClick}
      className={cn(
        "glass glow-border group cursor-pointer rounded-xl p-5 transition-all duration-300",
        "hover:scale-[1.02] hover:shadow-lg"
      )}
    >
      <div className="flex items-start justify-between">
        <div 
          className="flex h-10 w-10 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${course.color}20` }}
        >
          <BookOpen className="h-5 w-5" style={{ color: course.color }} />
        </div>
        <button className="rounded-lg p-1.5 text-muted-foreground opacity-0 transition-opacity hover:bg-muted group-hover:opacity-100">
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>
      
      <div className="mt-4">
        <p className="text-xs font-medium text-muted-foreground">{course.code}</p>
        <h3 className="mt-1 font-semibold text-foreground line-clamp-2">{course.name}</h3>
        {course.professor && (
          <p className="mt-1 text-sm text-muted-foreground">{course.professor}</p>
        )}
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium text-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress 
          value={progress} 
          className="h-1.5"
          indicatorClassName="bg-gradient-to-r from-primary to-primary/70"
        />
        <p className="text-xs text-muted-foreground">
          {completedTopics} of {course.topics.length} topics completed
        </p>
      </div>
    </div>
  );
}
