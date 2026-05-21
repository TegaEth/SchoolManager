import React, { useState } from 'react';
import { X, Eye, Users, CheckCircle2, Edit, Trash2 } from 'lucide-react';
import type { CourseRecord } from '../../context/EduContext';

interface CourseDrawerProps {
  courseRecord: CourseRecord | null;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const CourseDrawer: React.FC<CourseDrawerProps> = ({
  courseRecord,
  onClose,
  onEdit,
  onDelete
}) => {
  const [showCurriculum, setShowCurriculum] = useState(false);

  if (!courseRecord) return null;

  // Generate background colors for initials avatars
  const avatarColors = ['bg-emerald-500', 'bg-indigo-500', 'bg-sky-500', 'bg-amber-500', 'bg-rose-500'];
  const getAvatarColor = (name: string) => {
    const code = name.charCodeAt(0) + name.charCodeAt(name.length - 1);
    return avatarColors[code % avatarColors.length];
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
      />

      {/* Drawer Container Panel */}
      <div className="relative w-[460px] max-w-[90vw] bg-white h-full shadow-2xl animate-slide-in flex flex-col justify-between z-10 border-l border-slate-100">
        
        {/* Drawer Body Area */}
        <div className="p-8 overflow-y-auto flex-1 space-y-8">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase font-mono">
                Course Insights
              </span>
              <h3 className="text-2xl font-extrabold text-slate-950 font-display mt-1 leading-snug">
                {courseRecord.name}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full inline-block mt-2">
                Code: {courseRecord.id}
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={onEdit}
                title="Edit Course"
                className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition"
              >
                <Edit className="w-4.5 h-4.5" />
              </button>
              <button
                onClick={onDelete}
                title="Delete Course"
                className="p-2 rounded-xl text-red-400 hover:text-red-600 hover:bg-red-50 transition"
              >
                <Trash2 className="w-4.5 h-4.5" />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Grid Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-50">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                Enrollment
              </span>
              <p className="text-3xl font-extrabold text-slate-950 mt-1.5 font-display">
                {courseRecord.enrolledCount}
              </p>
              <span className="text-[10px] font-semibold text-slate-400 mt-1 block">
                active learners
              </span>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-50">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                Avg. Grade
              </span>
              <p className="text-3xl font-extrabold text-slate-950 mt-1.5 font-display flex items-baseline gap-1.5">
                {courseRecord.avgGrade}
                <span className="text-xs font-semibold text-slate-400 font-mono">({courseRecord.avgGpa.toFixed(1)})</span>
              </p>
              <span className="text-[10px] font-bold text-teal-600 mt-1 block">
                ★ Standard High
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Overview
            </span>
            <p className="text-sm font-medium text-slate-600 leading-relaxed bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50">
              {courseRecord.description}
            </p>
          </div>

          {/* Top Performing Students */}
          <div className="space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
              Top Performing Students
            </span>
            
            <div className="space-y-3">
              {courseRecord.topPerformers.length > 0 ? (
                courseRecord.topPerformers.map((performer, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:bg-slate-50/50 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full ${getAvatarColor(performer.name)} flex items-center justify-center text-white font-extrabold text-xs shadow-sm`}>
                        {getInitials(performer.name)}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-950 leading-snug">
                          {performer.name}
                        </h4>
                        <p className="text-[10px] font-medium text-slate-400 mt-0.5">
                          {performer.dept}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex px-2.5 py-1 bg-amber-50 text-amber-700 text-[10px] font-extrabold rounded-full border border-amber-100 shadow-sm">
                      {performer.score}% SCORE
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic">No grading metrics listed</p>
              )}
            </div>
          </div>

          {/* Curriculum Checklist */}
          {showCurriculum && (
            <div className="space-y-3 p-5 bg-[#F8FAFC] border border-slate-100 rounded-2xl animate-scale-up">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-2">
                Course Syllabus Checklist
              </span>
              <div className="space-y-2">
                {courseRecord.curriculum.map((topic, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons Footer */}
        <div className="p-8 border-t border-slate-100 bg-[#FAFAFA] flex items-center gap-4">
          <button
            onClick={() => setShowCurriculum(!showCurriculum)}
            className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold text-sm px-4 py-4 rounded-xl shadow-sm transition active:scale-[0.98]"
          >
            <Eye className="w-4 h-4" />
            {showCurriculum ? 'Hide Syllabus' : 'View Syllabus'}
          </button>

          <button
            onClick={() => alert(`Roster management for ${courseRecord.name}...`)}
            className="flex-1 flex items-center justify-center gap-2 bg-black hover:bg-slate-800 text-white font-semibold text-sm px-4 py-4 rounded-xl shadow-md transition active:scale-[0.98]"
          >
            <Users className="w-4 h-4" />
            Manage Roster
          </button>
        </div>
      </div>
    </div>
  );
};
