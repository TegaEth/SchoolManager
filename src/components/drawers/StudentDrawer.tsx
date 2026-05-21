import React from 'react';
import { X, Edit, Archive, BookOpen } from 'lucide-react';
import { useEdu } from '../../context/EduContext';
import type { StudentRecord } from '../../context/EduContext';

interface StudentDrawerProps {
  studentRecord: StudentRecord | null;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const StudentDrawer: React.FC<StudentDrawerProps> = ({
  studentRecord,
  onClose,
  onEdit,
  onDelete
}) => {
  const { courses } = useEdu();

  if (!studentRecord) return null;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  // Find actual course names from their IDs
  const getCourseName = (courseId: string) => {
    const course = courses.find((c) => c.id === courseId);
    return course ? course.name : courseId;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
      />

      {/* Drawer Container Panel */}
      <div className="relative w-[440px] max-w-[90vw] bg-white h-full shadow-2xl animate-slide-in flex flex-col justify-between z-10 border-l border-slate-100 overflow-hidden">
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-0">
          
          {/* Solid Black Header block */}
          <div className="bg-black text-white px-8 py-10 relative flex items-center gap-4">
            {/* Close Button X in a circle */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* White Initials Badge */}
            <div className="w-16 h-16 rounded-2xl bg-white text-black font-extrabold text-xl flex items-center justify-center shadow-lg font-display">
              {getInitials(studentRecord.name)}
            </div>

            {/* Profile Text */}
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-display leading-tight tracking-tight">
                {studentRecord.name}
              </h3>
              <p className="text-xs text-slate-400 font-semibold font-mono">
                {studentRecord.id}
              </p>
            </div>
          </div>

          {/* Body Area */}
          <div className="p-8 space-y-8 overflow-y-auto flex-1">
            {/* Stats Age & Current Class */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-50">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Age
                </span>
                <p className="text-3xl font-extrabold text-slate-950 mt-1.5 font-display">
                  {studentRecord.age}
                </p>
              </div>

              <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-50">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Current Class
                </span>
                <p className="text-base font-extrabold text-slate-950 mt-2 font-display leading-tight truncate">
                  {studentRecord.className}
                </p>
              </div>
            </div>

            {/* Enrolled Courses */}
            <div className="space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                Enrolled Courses ({studentRecord.enrolledCourses.length})
              </span>

              <div className="space-y-2.5">
                {studentRecord.enrolledCourses.length > 0 ? (
                  studentRecord.enrolledCourses.map((courseId) => (
                    <div
                      key={courseId}
                      className="bg-[#F8FAFC] border border-slate-100 hover:border-slate-200 p-4 rounded-xl flex items-center gap-3 transition cursor-pointer"
                    >
                      <BookOpen className="w-5 h-5 text-slate-400 flex-shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 leading-snug">
                          {getCourseName(courseId)}
                        </h4>
                        <span className="text-[9px] font-semibold text-slate-400 font-mono">
                          {courseId}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">Not enrolled in any academic courses</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions block */}
        <div className="p-8 border-t border-slate-100 bg-[#FAFAFA] space-y-4 flex-shrink-0">
          <button
            onClick={onEdit}
            className="w-full flex items-center justify-center gap-2 bg-black hover:bg-slate-800 text-white font-semibold text-sm px-4 py-4 rounded-xl shadow-md transition active:scale-[0.98] cursor-pointer"
          >
            <Edit className="w-4 h-4" />
            Edit Student Record
          </button>

          <button
            onClick={() => {
              if (confirm(`Are you sure you want to archive the permanent record of ${studentRecord.name}?`)) {
                onDelete();
              }
            }}
            className="w-full flex items-center justify-center gap-2 text-red-500 hover:text-red-700 bg-transparent hover:bg-red-50/50 font-bold text-xs px-4 py-3 rounded-xl transition active:scale-[0.98] cursor-pointer"
          >
            <Archive className="w-4 h-4" />
            Archive Permanent Record
          </button>
        </div>
      </div>
    </div>
  );
};
