import { useState, useEffect } from 'react';
import { Course, StudySession, StudyStats, Topic } from '@/types/study';

const STORAGE_KEY = 'study-planner-data';

const defaultCourses: Course[] = [
  {
    id: '1',
    name: 'Data Structures & Algorithms',
    code: 'CS201',
    color: 'hsl(173 80% 45%)',
    professor: 'Dr. Smith',
    credits: 4,
    topics: [
      { id: '1-1', name: 'Arrays and Linked Lists', completed: true, priority: 'high', estimatedHours: 3 },
      { id: '1-2', name: 'Stacks and Queues', completed: true, priority: 'high', estimatedHours: 2 },
      { id: '1-3', name: 'Trees and Graphs', completed: false, priority: 'high', estimatedHours: 5 },
      { id: '1-4', name: 'Sorting Algorithms', completed: false, priority: 'medium', estimatedHours: 4 },
      { id: '1-5', name: 'Dynamic Programming', completed: false, priority: 'high', estimatedHours: 6 },
    ],
  },
  {
    id: '2',
    name: 'Calculus II',
    code: 'MATH202',
    color: 'hsl(280 80% 55%)',
    professor: 'Prof. Johnson',
    credits: 3,
    topics: [
      { id: '2-1', name: 'Integration Techniques', completed: true, priority: 'high', estimatedHours: 4 },
      { id: '2-2', name: 'Series and Sequences', completed: false, priority: 'medium', estimatedHours: 3 },
      { id: '2-3', name: 'Polar Coordinates', completed: false, priority: 'low', estimatedHours: 2 },
    ],
  },
  {
    id: '3',
    name: 'Database Systems',
    code: 'CS305',
    color: 'hsl(38 92% 50%)',
    professor: 'Dr. Williams',
    credits: 3,
    topics: [
      { id: '3-1', name: 'SQL Fundamentals', completed: true, priority: 'high', estimatedHours: 2 },
      { id: '3-2', name: 'Normalization', completed: false, priority: 'high', estimatedHours: 3 },
      { id: '3-3', name: 'Indexing & Query Optimization', completed: false, priority: 'medium', estimatedHours: 4 },
      { id: '3-4', name: 'Transactions & ACID', completed: false, priority: 'high', estimatedHours: 3 },
    ],
  },
];

export function useStudyData() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      setCourses(data.courses || defaultCourses);
      setSessions(data.sessions || []);
    } else {
      setCourses(defaultCourses);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ courses, sessions }));
    }
  }, [courses, sessions, isLoaded]);

  const stats: StudyStats = {
    totalCourses: courses.length,
    totalTopics: courses.reduce((acc, c) => acc + c.topics.length, 0),
    completedTopics: courses.reduce((acc, c) => acc + c.topics.filter(t => t.completed).length, 0),
    totalHours: courses.reduce((acc, c) => acc + c.topics.reduce((a, t) => a + t.estimatedHours, 0), 0),
    completedHours: courses.reduce((acc, c) => acc + c.topics.filter(t => t.completed).reduce((a, t) => a + t.estimatedHours, 0), 0),
    streakDays: 7,
  };

  const addCourse = (course: Omit<Course, 'id' | 'topics'>) => {
    const newCourse: Course = {
      ...course,
      id: Date.now().toString(),
      topics: [],
    };
    setCourses([...courses, newCourse]);
  };

  const deleteCourse = (courseId: string) => {
    setCourses(courses.filter(c => c.id !== courseId));
  };

  const addTopic = (courseId: string, topic: Omit<Topic, 'id' | 'completed'>) => {
    setCourses(courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          topics: [...c.topics, { ...topic, id: Date.now().toString(), completed: false }],
        };
      }
      return c;
    }));
  };

  const toggleTopic = (courseId: string, topicId: string) => {
    setCourses(courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          topics: c.topics.map(t => 
            t.id === topicId ? { ...t, completed: !t.completed } : t
          ),
        };
      }
      return c;
    }));
  };

  const deleteTopic = (courseId: string, topicId: string) => {
    setCourses(courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          topics: c.topics.filter(t => t.id !== topicId),
        };
      }
      return c;
    }));
  };

  const addSession = (session: Omit<StudySession, 'id' | 'completed'>) => {
    setSessions([...sessions, { ...session, id: Date.now().toString(), completed: false }]);
  };

  const toggleSession = (sessionId: string) => {
    setSessions(sessions.map(s => 
      s.id === sessionId ? { ...s, completed: !s.completed } : s
    ));
  };

  return {
    courses,
    sessions,
    stats,
    isLoaded,
    addCourse,
    deleteCourse,
    addTopic,
    toggleTopic,
    deleteTopic,
    addSession,
    toggleSession,
  };
}
