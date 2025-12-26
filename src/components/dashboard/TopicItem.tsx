import { Check, Clock, Trash2 } from 'lucide-react';
import { Topic } from '@/types/study';
import { cn } from '@/lib/utils';

interface TopicItemProps {
  topic: Topic;
  courseColor: string;
  onToggle: () => void;
  onDelete: () => void;
}

export function TopicItem({ topic, courseColor, onToggle, onDelete }: TopicItemProps) {
  const priorityColors = {
    low: 'bg-muted text-muted-foreground',
    medium: 'bg-warning/10 text-warning',
    high: 'bg-destructive/10 text-destructive',
  };

  return (
    <div className={cn(
      "group flex items-center gap-3 rounded-lg border border-border/50 bg-card/50 p-3 transition-all duration-200",
      topic.completed && "opacity-60"
    )}>
      <button
        onClick={onToggle}
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200",
          topic.completed 
            ? "border-primary bg-primary" 
            : "border-border hover:border-primary/50"
        )}
      >
        {topic.completed && (
          <Check className="h-4 w-4 text-primary-foreground animate-check" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className={cn(
          "font-medium text-foreground transition-all",
          topic.completed && "line-through text-muted-foreground"
        )}>
          {topic.name}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span className={cn(
            "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
            priorityColors[topic.priority]
          )}>
            {topic.priority}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {topic.estimatedHours}h
          </span>
        </div>
      </div>

      <button
        onClick={onDelete}
        className="rounded-lg p-1.5 text-muted-foreground opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
