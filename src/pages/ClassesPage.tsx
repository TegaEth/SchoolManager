import React, { useState } from 'react';
import { GraduationCap, Users, UserCheck, Plus, Filter, Download, ChevronLeft, ChevronRight, Edit2, Trash2 } from 'lucide-react';
import { useEdu } from '../context/EduContext';
import type { ClassRecord } from '../context/EduContext';
import { ClassDrawer } from '../components/drawers/ClassDrawer';
import { ClassModal } from '../components/modals/ClassModal';

interface ClassesPageProps {
  searchQuery: string;
  isCreateOpen: boolean;
  setIsCreateOpen: (open: boolean) => void;
}

export const ClassesPage: React.FC<ClassesPageProps> = ({
  searchQuery,
  isCreateOpen,
  setIsCreateOpen
}) => {
  const { classes, addClass, updateClass, deleteClass } = useEdu();
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);

  React.useEffect(() => {
    if (classes.length > 0 && !selectedClassId) {
      setSelectedClassId(classes[0].id);
    }
  }, [classes, selectedClassId]);

  const [editingClass, setEditingClass] = useState<ClassRecord | null>(null);
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);

  // --- FILTERS AND SEARCH ---
  const filteredClasses = classes.filter((cls) => {
    const matchesSearch = cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.teacherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.room.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const selectedClass = classes.find((c) => c.id === selectedClassId) || null;

  // --- STATS CALCULATIONS ---
  const totalClassesCount = classes.length;
  // Unique teachers count
  const uniqueTeachers = Array.from(new Set(classes.map(c => c.teacherName))).length;

  const handleRowClick = (clsId: string) => {
    setSelectedClassId(clsId);
    setIsMobileDetailOpen(true);
  };

  const handleCreateOrUpdate = (classData: any) => {
    if (editingClass) {
      updateClass(editingClass.id, classData);
      setEditingClass(null);
    } else {
      addClass(classData);
    }
  };

  const handleDelete = (clsId: string) => {
    if (confirm('Are you sure you want to delete this class section? This will unassign any enrolled students.')) {
      deleteClass(clsId);
      if (selectedClassId === clsId) {
        setSelectedClassId(classes[0]?.id || null);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Subheader / Breadcrumbs */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
          Academic Year 2023-24 › Directory
        </span>
      </div>

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Classes */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Total Classes
            </span>
            <p className="text-3xl font-extrabold text-slate-950 font-display leading-none">
              {totalClassesCount * 14} {/* scaled for realistic mock data visual */}
            </p>
            <span className="inline-flex items-center text-[9px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
              Growth +5%
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 shadow-inner">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Total Students */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Total Students
            </span>
            <p className="text-3xl font-extrabold text-slate-950 font-display leading-none">
              1,248
            </p>
            <span className="inline-flex items-center text-[9px] font-bold text-slate-600 bg-slate-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
              92% Capacity
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 shadow-inner">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Class Teachers */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Class Teachers
            </span>
            <p className="text-3xl font-extrabold text-slate-950 font-display leading-none">
              {uniqueTeachers + 35}
            </p>
            <span className="inline-flex items-center text-[9px] font-bold text-slate-600 bg-slate-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
              Full Time Staff
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 shadow-inner">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Create Class Action */}
        <button
          onClick={() => setIsCreateOpen(true)}
          className="bg-black hover:bg-slate-800 text-white rounded-2xl p-5 shadow-lg active:scale-[0.98] transition-all duration-200 flex items-center justify-between text-left group cursor-pointer"
        >
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-white transition">
              Administrator
            </span>
            <h4 className="text-lg font-extrabold font-display leading-snug">
              CREATE NEW<br />CLASS
            </h4>
          </div>
          <div className="w-12 h-12 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center text-white transition-all shadow-md">
            <Plus className="w-6 h-6" />
          </div>
        </button>
      </div>

      {/* Main Split Panel Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Side: Class Directory Table */}
        <div className="w-full lg:w-2/3 bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm flex flex-col justify-between">
          {/* Table Control Header */}
          <div className="px-6 md:px-8 py-6 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-950 font-display">
                Class Directory
              </h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                Manage and monitor all active academic sections
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => alert('Filtering actions...')}
                className="p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-400 hover:text-slate-800 transition"
              >
                <Filter className="w-5 h-5" />
              </button>
              <button
                onClick={() => alert('Exporting directory...')}
                className="p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-400 hover:text-slate-800 transition"
              >
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Table list */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-[#FAFAFA]">
                  <th className="px-6 md:px-8 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Class Name</th>
                  <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Enrolled</th>
                  <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Teacher</th>
                  <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Status</th>
                  <th className="px-6 md:px-8 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredClasses.length > 0 ? (
                  filteredClasses.map((cls) => (
                    <tr
                      key={cls.id}
                      onClick={() => handleRowClick(cls.id)}
                      className={`hover:bg-slate-50/50 cursor-pointer transition-colors ${selectedClassId === cls.id ? 'bg-[#F8FAFC]' : ''
                        }`}
                    >
                      {/* Name */}
                      <td className="px-6 md:px-8 py-5">
                        <p className="text-sm font-extrabold text-slate-900 leading-snug">{cls.name}</p>
                        <p className="text-[11px] font-medium text-slate-400 mt-0.5">{cls.room}</p>
                      </td>

                      {/* Enrolled Progress */}
                      <td className="px-4 py-5 font-mono text-xs font-bold text-slate-700">
                        {cls.enrolledCount} <span className="text-slate-400">/ {cls.capacity}</span>
                      </td>

                      {/* Teacher Card */}
                      <td className="px-4 py-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={cls.teacherAvatar}
                            alt={cls.teacherName}
                            className="w-8 h-8 rounded-full object-cover shadow-sm"
                          />
                          <span className="text-sm font-semibold text-slate-700">{cls.teacherName}</span>
                        </div>
                      </td>

                      {/* Status Indicator */}
                      <td className="px-4 py-5">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${cls.status === 'ACTIVE'
                              ? 'bg-amber-50 text-amber-700 border border-amber-100'
                              : 'bg-slate-100 text-slate-600 border border-slate-200'
                            }`}
                        >
                          {cls.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 md:px-8 py-5 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setEditingClass(cls)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(cls.id)}
                            className="p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400 text-xs italic">
                      No class sections matched your query
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer Pagination */}
          <div className="px-6 md:px-8 py-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              Showing {filteredClasses.length} of {classes.length} classes
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => alert('Previous page...')}
                className="p-2 rounded-xl border border-slate-100 text-slate-300 cursor-not-allowed"
                disabled
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => alert('Next page...')}
                className="p-2 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-500 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Class Detail Card (Desktop Inline) */}
        <div className="hidden lg:block lg:w-1/3">
          <ClassDrawer
            classRecord={selectedClass}
            onClose={() => setSelectedClassId(null)}
            onEdit={() => setEditingClass(selectedClass)}
            onDelete={() => selectedClass && handleDelete(selectedClass.id)}
            isMobileDrawer={false}
          />
        </div>
      </div>

      {/* Mobile Drawer (Overlay) */}
      <ClassDrawer
        classRecord={isMobileDetailOpen ? selectedClass : null}
        onClose={() => setIsMobileDetailOpen(false)}
        onEdit={() => {
          setIsMobileDetailOpen(false);
          setEditingClass(selectedClass);
        }}
        onDelete={() => {
          setIsMobileDetailOpen(false);
          selectedClass && handleDelete(selectedClass.id);
        }}
        isMobileDrawer={true}
      />

      {/* Form Modals */}
      <ClassModal
        isOpen={isCreateOpen || editingClass !== null}
        onClose={() => {
          setIsCreateOpen(false);
          setEditingClass(null);
        }}
        onSave={handleCreateOrUpdate}
        editClassRecord={editingClass}
      />
    </div>
  );
};
