export interface Topic {
  id: string;
  name: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  estimatedHours: number;
  notes?: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  color: string;
  professor?: string;
  credits: number;
  topics: Topic[];
  schedule?: StudySession[];
}

export interface StudySession {
  id: string;
  courseId: string;
  topicId?: string;
  date: string;
  startTime: string;
  endTime: string;
  completed: boolean;
}

export interface StudyStats {
  totalCourses: number;
  totalTopics: number;
  completedTopics: number;
  totalHours: number;
  completedHours: number;
  streakDays: number;
}
