import React, { useState } from 'react';
import { Users, BookOpen, Layers, Search, Filter, Download, Edit2, Trash2 } from 'lucide-react';
import { useEdu } from '../context/EduContext';
import type { StudentRecord } from '../context/EduContext';
import { StudentDrawer } from '../components/drawers/StudentDrawer';
import { StudentModal } from '../components/modals/StudentModal';

interface StudentsPageProps {
  searchQuery: string;
  isCreateOpen: boolean;
  setIsCreateOpen: (open: boolean) => void;
}

export const StudentsPage: React.FC<StudentsPageProps> = ({
  searchQuery,
  isCreateOpen,
  setIsCreateOpen
}) => {
  const { students, addStudent, updateStudent, deleteStudent } = useEdu();
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [editingStudent, setEditingStudent] = useState<StudentRecord | null>(null);
  const [classFilter, setClassFilter] = useState('');
  const [tableSearch, setTableSearch] = useState('');

  // --- FILTERS & SEARCH ---
  const filteredStudents = students.filter((student) => {
    const matchesSearchQuery = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesTableSearch = student.name.toLowerCase().includes(tableSearch.toLowerCase()) ||
      student.id.toLowerCase().includes(tableSearch.toLowerCase());
      
    const matchesClass = classFilter === '' || student.className === classFilter;
    
    return matchesSearchQuery && matchesTableSearch && matchesClass;
  });

  const selectedStudent = students.find((s) => s.id === selectedStudentId) || null;

  // Generate background colors for initials avatars
  const avatarColors = ['bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-teal-500', 'bg-rose-500'];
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

  const handleCreateOrUpdate = (studentData: any) => {
    if (editingStudent) {
      updateStudent(editingStudent.id, studentData);
      setEditingStudent(null);
    } else {
      addStudent(studentData);
    }
  };

  const handleDelete = (studentId: string) => {
    if (confirm('Are you sure you want to remove this student record? This will unenroll them from all courses.')) {
      deleteStudent(studentId);
      setSelectedStudentId(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Students */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Total Students
            </span>
            <p className="text-3xl font-extrabold text-slate-950 font-display leading-none">
              1,284
            </p>
            <span className="inline-flex items-center text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
              +12% Monthly
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 shadow-inner">
            <Users className="w-6 h-6 animate-bounce" />
          </div>
        </div>

        {/* Card 2: Active Classes */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Active Classes
            </span>
            <p className="text-3xl font-extrabold text-slate-950 font-display leading-none">
              42
            </p>
            <span className="inline-flex items-center text-[9px] font-bold text-slate-600 bg-slate-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
              98% occupancy
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 shadow-inner">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Avg Enrolled */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Avg Enrolled
            </span>
            <p className="text-3xl font-extrabold text-slate-950 font-display leading-none">
              4.8
            </p>
            <span className="inline-flex items-center text-[9px] font-bold text-slate-600 bg-slate-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
              Courses per student
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 shadow-inner">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Quick Insights (Black Card) */}
        <div className="bg-black text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between h-[120px]">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Quick Insights
            </h4>
            <p className="text-[10px] font-medium text-slate-300 leading-snug mt-1.5 line-clamp-2">
              Science Dept has seen a 24% surge in enrollment this month.
            </p>
          </div>
          <button 
            onClick={() => alert('Generating Insight Report...')}
            className="w-full bg-white hover:bg-slate-100 text-black font-extrabold text-[10px] py-2 rounded-xl transition active:scale-[0.98] uppercase tracking-wider"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Student Directory Listing Section */}
      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm flex flex-col justify-between">
        
        {/* Table Controls (Search, Class Filter, Filters, Exports) */}
        <div className="px-6 md:px-8 py-6 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:max-w-xl">
            {/* Inline find search */}
            <div className="relative flex items-center flex-1">
              <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                placeholder="Find students..."
                className="w-full bg-[#F1F5F9] text-slate-900 placeholder-slate-400 text-xs pl-10 pr-4 py-3 rounded-xl border border-transparent focus:bg-white focus:border-slate-200 focus:outline-none transition-all"
              />
            </div>

            {/* Class filter dropdown */}
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="bg-[#F1F5F9] text-slate-800 text-xs font-semibold px-4 py-3 rounded-xl border border-transparent focus:bg-white focus:outline-none appearance-none cursor-pointer pr-8 relative"
            >
              <option value="">Filter by Class</option>
              {Array.from(new Set(students.map(s => s.className))).map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => alert('Opening advanced filters...')}
              className="p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-400 hover:text-slate-800 transition"
            >
              <Filter className="w-5 h-5" />
            </button>
            <button 
              onClick={() => alert('Downloading students directory...')}
              className="p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-400 hover:text-slate-800 transition"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Directory Listing Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-[#FAFAFA]">
                <th className="px-6 md:px-8 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Student Name</th>
                <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Age</th>
                <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Class</th>
                <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Courses</th>
                <th className="px-6 md:px-8 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    onClick={() => setSelectedStudentId(student.id)}
                    className="hover:bg-slate-50/50 cursor-pointer transition"
                  >
                    {/* Name + ID initials avatar */}
                    <td className="px-6 md:px-8 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full ${getAvatarColor(student.name)} text-white flex items-center justify-center text-xs font-bold shadow-sm font-display`}>
                          {getInitials(student.name)}
                        </div>
                        <div>
                          <p className="text-sm font-extrabold text-slate-900 leading-snug">{student.name}</p>
                          <p className="text-[10px] font-medium text-slate-400 tracking-wider font-mono mt-0.5">{student.id}</p>
                        </div>
                      </div>
                    </td>

                    {/* Age */}
                    <td className="px-4 py-4 text-sm font-semibold text-slate-700">
                      {student.age}
                    </td>

                    {/* Class badge */}
                    <td className="px-4 py-4">
                      <span className="inline-flex px-3 py-1 bg-slate-50 text-slate-700 border border-slate-100 text-[10px] font-bold rounded-full uppercase tracking-wider">
                        {student.className}
                      </span>
                    </td>

                    {/* Enrolled course count */}
                    <td className="px-4 py-4 text-sm font-extrabold text-slate-900 font-mono">
                      {student.coursesCount}
                    </td>

                    {/* Action buttons */}
                    <td className="px-6 md:px-8 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setEditingStudent(student)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-950 hover:bg-slate-100 transition"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(student.id)}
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
                    No students found matching filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination control */}
        <div className="px-6 md:px-8 py-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-500">
          <span>
            Showing 1-{filteredStudents.length} of {students.length} students
          </span>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => alert('Previous page...')}
              className="px-4 py-2 rounded-xl border border-slate-100 text-slate-300 font-bold bg-[#FBFBFB] cursor-not-allowed text-xs transition"
              disabled
            >
              Previous
            </button>
            <button 
              onClick={() => alert('Next page...')}
              className="px-4 py-2 rounded-xl bg-black hover:bg-slate-800 text-white font-bold text-xs transition shadow-sm active:scale-[0.98]"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Selected Student Profile slide-over details panel */}
      {selectedStudentId && (
        <StudentDrawer
          studentRecord={selectedStudent}
          onClose={() => setSelectedStudentId(null)}
          onEdit={() => {
            setEditingStudent(selectedStudent);
            setSelectedStudentId(null);
          }}
          onDelete={() => selectedStudent && handleDelete(selectedStudent.id)}
        />
      )}

      {/* Student Add/Edit modal */}
      <StudentModal
        isOpen={isCreateOpen || editingStudent !== null}
        onClose={() => {
          setIsCreateOpen(false);
          setEditingStudent(null);
        }}
        onSave={handleCreateOrUpdate}
        editStudentRecord={editingStudent}
      />
    </div>
  );
};
