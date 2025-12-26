import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { CourseCard } from '@/components/dashboard/CourseCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStudyData } from '@/hooks/useStudyData';
import { AddCourseModal } from '@/components/modals/AddCourseModal';
import { useNavigate } from 'react-router-dom';

export default function Courses() {
  const { courses, addCourse, isLoaded } = useStudyData();
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filteredCourses = courses.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.code.toLowerCase().includes(search.toLowerCase())
  );

  if (!isLoaded) {
    return (
      <Layout>
        <div className="flex h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Courses</h1>
            <p className="mt-1 text-muted-foreground">
              Manage your courses and track progress
            </p>
          </div>
          <Button onClick={() => setShowAddCourse(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Course
          </Button>
        </div>

        {/* Search */}
        <div className="relative animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses..."
            className="pl-10"
          />
        </div>

        {/* Courses Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          {filteredCourses.map((course, i) => (
            <div key={course.id} style={{ animationDelay: `${0.1 * i}s` }} className="animate-fade-in">
              <CourseCard 
                course={course} 
                onClick={() => navigate(`/courses/${course.id}`)}
              />
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">No courses found</p>
            <Button 
              variant="link" 
              onClick={() => setShowAddCourse(true)}
              className="mt-2"
            >
              Add your first course
            </Button>
          </div>
        )}
      </div>

      <AddCourseModal
        isOpen={showAddCourse}
        onClose={() => setShowAddCourse(false)}
        onAdd={addCourse}
      />
    </Layout>
  );
}
