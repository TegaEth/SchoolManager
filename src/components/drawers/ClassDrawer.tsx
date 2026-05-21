import React from 'react';
import { X, Send, Download, GraduationCap, Edit, Trash2 } from 'lucide-react';
import type { ClassRecord } from '../../context/EduContext';

interface ClassDrawerProps {
  classRecord: ClassRecord | null;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isMobileDrawer?: boolean; // True when rendered as overlay on mobile
}

export const ClassDrawer: React.FC<ClassDrawerProps> = ({
  classRecord,
  onClose,
  onEdit,
  onDelete,
  isMobileDrawer = false
}) => {
  if (!classRecord) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-slate-100 flex flex-col items-center justify-center text-center h-[400px]">
        <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 mb-4">
          <GraduationCap className="w-8 h-8" />
        </div>
        <h3 className="font-bold text-slate-800 text-base">No Class Selected</h3>
        <p className="text-slate-400 text-xs mt-1 max-w-[200px]">
          Select a class from the directory list to view detailed analytics
        </p>
      </div>
    );
  }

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

  const drawerContent = (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 flex flex-col justify-between h-full relative">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase font-mono">
              Class Detail
            </span>
            <h3 className="text-2xl font-extrabold text-slate-950 font-display mt-1">
              {classRecord.name}
            </h3>
            <p className="text-sm text-slate-500 font-medium mt-0.5">
              {classRecord.room}
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onEdit}
              title="Edit Record"
              className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition"
            >
              <Edit className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={onDelete}
              title="Delete Record"
              className="p-2 rounded-xl text-red-400 hover:text-red-600 hover:bg-red-50 transition"
            >
              <Trash2 className="w-4.5 h-4.5" />
            </button>
            {isMobileDrawer && (
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-50">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Enrolled
            </span>
            <p className="text-2xl font-extrabold text-slate-950 mt-1 font-display">
              {classRecord.enrolledCount} <span className="text-slate-400 text-sm font-medium">/ {classRecord.capacity}</span>
            </p>
            {/* Simple progress bar */}
            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
              <div 
                className="bg-black h-full rounded-full transition-all duration-300"
                style={{ width: `${(classRecord.enrolledCount / classRecord.capacity) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-50">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Avg. GPA
            </span>
            <p className="text-2xl font-extrabold text-slate-950 mt-1 font-display">
              {classRecord.gpa.toFixed(2)}
            </p>
            <span className="text-[10px] font-bold text-emerald-600 mt-2 block">
              ★ Exceptional
            </span>
          </div>
        </div>

        {/* Top Performers */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
              Top Performers
            </span>
            <button className="text-[10px] font-bold text-blue-600 hover:text-blue-700 transition">
              View Analytics
            </button>
          </div>

          <div className="space-y-3">
            {classRecord.topPerformers.length > 0 ? (
              classRecord.topPerformers.map((performer) => (
                <div 
                  key={performer.id} 
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50/50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full ${getAvatarColor(performer.name)} flex items-center justify-center text-white font-bold text-xs shadow-sm`}>
                      {getInitials(performer.name)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-snug">
                        {performer.name}
                      </h4>
                      <p className="text-[10px] font-medium text-slate-400">
                        ID: {performer.id}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-slate-950">
                    {performer.score}%
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic">No performers cataloged yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Buttons Actions */}
      <div className="space-y-3 pt-6 border-t border-slate-50">
        <button
          onClick={() => alert(`Messaging Lead Educator ${classRecord.teacherName}...`)}
          className="w-full flex items-center justify-center gap-2 bg-black hover:bg-slate-800 text-white font-semibold text-sm px-4 py-4 rounded-xl shadow-md transition-all active:scale-[0.98]"
        >
          <Send className="w-4 h-4" />
          Send Message to Teacher
        </button>

        <button
          onClick={() => alert(`Downloading progress report for ${classRecord.name}...`)}
          className="w-full flex items-center justify-center gap-2 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-slate-800 font-semibold text-sm px-4 py-4 rounded-xl transition-all active:scale-[0.98]"
        >
          <Download className="w-4 h-4" />
          Download Progress Report
        </button>
      </div>
    </div>
  );

  if (isMobileDrawer) {
    return (
      <div className="fixed inset-0 z-50 md:hidden flex">
        {/* Backdrop overlay */}
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
        />
        {/* Drawer content drawer */}
        <div className="relative flex flex-col w-[380px] max-w-[85vw] ml-auto h-full animate-slide-in shadow-2xl z-10">
          {drawerContent}
        </div>
      </div>
    );
  }

  return drawerContent;
};
