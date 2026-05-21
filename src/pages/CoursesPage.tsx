import React, { useState } from 'react';
import { BookOpen, Calculator, FlaskConical, Code, Plus, Download } from 'lucide-react';
import { useEdu } from '../context/EduContext';
import type { CourseRecord } from '../context/EduContext';
import { CourseDrawer } from '../components/drawers/CourseDrawer';
import { CourseModal } from '../components/modals/CourseModal';

interface CoursesPageProps {
  searchQuery: string;
  isCreateOpen: boolean;
  setIsCreateOpen: (open: boolean) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  searchQuery,
  isCreateOpen,
  setIsCreateOpen
}) => {
  const { courses, addCourse, updateCourse, deleteCourse } = useEdu();
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [editingCourse, setEditingCourse] = useState<CourseRecord | null>(null);

  // --- FILTERS & SEARCH ---
  const filteredCourses = courses.filter(course => 
    course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedCourse = courses.find(c => c.id === selectedCourseId) || null;

  // Render SVG icons dynamically
  const renderCourseIcon = (iconType: string) => {
    switch (iconType) {
      case 'math':
        return (
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
            <Calculator className="w-6 h-6 animate-pulse" />
          </div>
        );
      case 'physics':
        return (
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
            <FlaskConical className="w-6 h-6 animate-pulse" />
          </div>
        );
      case 'code':
        return (
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100">
            <Code className="w-6 h-6 animate-pulse" />
          </div>
        );
      default:
        return (
          <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center border border-slate-100">
            <BookOpen className="w-6 h-6 animate-pulse" />
          </div>
        );
    }
  };

  const handleCreateOrUpdate = async (courseData: any, enrolledStudentIds: string[]) => {
    if (editingCourse) {
      await updateCourse(editingCourse.id, courseData, enrolledStudentIds);
      setEditingCourse(null);
    } else {
      await addCourse(courseData, enrolledStudentIds);
    }
  };

  const handleDelete = (courseId: string) => {
    if (confirm('Are you sure you want to delete this course? All students enrolled will be unassigned.')) {
      deleteCourse(courseId);
      setSelectedCourseId(null);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title Header area */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-extrabold text-slate-950 font-display tracking-tight">
            Course Management
          </h2>
          <p className="text-sm text-slate-400 font-medium max-w-2xl">
            Centralize your academic curriculum, track student engagement, and optimize performance across departments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => alert('Exporting curriculum details...')}
            className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold text-sm px-4.5 py-3 rounded-xl shadow-sm transition active:scale-[0.98]"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          <button 
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center justify-center gap-2 bg-black hover:bg-slate-800 text-white font-semibold text-sm px-5 py-3.5 rounded-xl shadow-md transition active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            Create Course
          </button>
        </div>
      </div>

      {/* Grid of Courses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            onClick={() => setSelectedCourseId(course.id)}
            className="bg-white rounded-3xl p-6 border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between h-[230px]"
          >
            {/* Top row */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  {course.id}
                </span>
                <span className="inline-flex px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-100 text-[9px] font-bold rounded-full uppercase tracking-wider">
                  {course.status}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-3">
                {renderCourseIcon(course.icon)}
                <div>
                  <h4 className="text-base font-extrabold text-slate-950 font-display leading-snug">
                    {course.name}
                  </h4>
                </div>
              </div>

              <p className="text-xs font-medium text-slate-400 line-clamp-2 mt-1">
                {course.description}
              </p>
            </div>

            {/* Divider and Footer */}
            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
              {/* Stacked avatars or student indicators */}
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-slate-200 border border-white flex items-center justify-center text-[8px] font-bold text-slate-600 shadow-sm uppercase">AS</div>
                  <div className="w-6 h-6 rounded-full bg-slate-300 border border-white flex items-center justify-center text-[8px] font-bold text-slate-600 shadow-sm uppercase">SJ</div>
                  <div className="w-6 h-6 rounded-full bg-slate-400 border border-white flex items-center justify-center text-[8px] font-bold text-white shadow-sm font-mono">+{(course.enrolledCount - 2) > 0 ? (course.enrolledCount - 2) : 0}</div>
                </div>
                <span className="text-[10px] font-bold text-slate-500">
                  {course.enrolledCount} Enrolled
                </span>
              </div>

              {/* Sections / Location pill */}
              <span className="inline-flex bg-blue-50 text-blue-700 border border-blue-100 font-bold px-2.5 py-0.5 rounded-full text-[9px]">
                {course.sections}
              </span>
            </div>
          </div>
        ))}

        {/* Create Course dashed placeholder card */}
        <div
          onClick={() => setIsCreateOpen(true)}
          className="border-2 border-dashed border-slate-200 hover:border-slate-400 bg-slate-50/50 hover:bg-slate-50 rounded-3xl cursor-pointer p-6 flex flex-col justify-center items-center text-center transition-all duration-300 h-[230px]"
        >
          <div className="w-12 h-12 rounded-full bg-white text-slate-400 shadow-sm border border-slate-100 flex items-center justify-center text-xl mb-4 group-hover:scale-105 transition-all">
            <Plus className="w-6 h-6 text-slate-500" />
          </div>
          <h4 className="text-sm font-extrabold text-slate-900 font-display">
            Create Course
          </h4>
          <p className="text-xs text-slate-400 font-medium mt-1.5 max-w-[160px]">
            Design a new academic path
          </p>
        </div>
      </div>

      {/* Course Insights Drawer */}
      {selectedCourseId && (
        <CourseDrawer
          courseRecord={selectedCourse}
          onClose={() => setSelectedCourseId(null)}
          onEdit={() => {
            setEditingCourse(selectedCourse);
            setSelectedCourseId(null);
          }}
          onDelete={() => selectedCourse && handleDelete(selectedCourse.id)}
        />
      )}

      {/* Course Modals */}
      <CourseModal
        isOpen={isCreateOpen || editingCourse !== null}
        onClose={() => {
          setIsCreateOpen(false);
          setEditingCourse(null);
        }}
        onSave={handleCreateOrUpdate}
        editCourseRecord={editingCourse}
      />
    </div>
  );
};
