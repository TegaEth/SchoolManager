import React, { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import { useEdu } from '../../context/EduContext';
import type { CourseRecord } from '../../context/EduContext';

interface CourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (courseData: {
    id: string; // Course ID
    name: string;
    description: string;
    avgGrade: string;
    avgGpa: number;
    sections: string;
    status: 'Active' | 'Inactive';
    icon: 'math' | 'physics' | 'code' | 'default';
    topPerformers: any[];
    curriculum: string[];
  }, enrolledStudentIds: string[]) => void;
  editCourseRecord?: CourseRecord | null;
}

export const CourseModal: React.FC<CourseModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editCourseRecord
}) => {
  const { students } = useEdu();
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  const [description, setDescription] = useState('');
  const [sections, setSections] = useState('Sections A, B');
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [studentSearch, setStudentSearch] = useState('');

  // Initializing or resetting form fields
  useEffect(() => {
    if (editCourseRecord) {
      setName(editCourseRecord.name);
      setId(editCourseRecord.id);
      setDescription(editCourseRecord.description);
      setSections(editCourseRecord.sections);
      
      // Get all students enrolled in this course
      const currentEnrolled = students
        .filter(s => s.enrolledCourses.includes(editCourseRecord.id))
        .map(s => s.id);
      setSelectedStudentIds(currentEnrolled);
    } else {
      setName('');
      setId('');
      setDescription('');
      setSections('Sections A, B');
      setSelectedStudentIds([]);
    }
  }, [editCourseRecord, isOpen, students]);

  if (!isOpen) return null;

  // Search filtered students
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
    s.className.toLowerCase().includes(studentSearch.toLowerCase())
  );

  const handleToggleStudent = (studentId: string) => {
    setSelectedStudentIds(prev => 
      prev.includes(studentId)
        ? prev.filter(sid => sid !== studentId)
        : [...prev, studentId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      alert('Course name is required');
      return;
    }

    // Determine default icons based on course name
    let icon: 'math' | 'physics' | 'code' | 'default' = 'default';
    const lowerName = name.toLowerCase();
    if (lowerName.includes('math') || lowerName.includes('calculus') || lowerName.includes('algebra')) {
      icon = 'math';
    } else if (lowerName.includes('physics') || lowerName.includes('science') || lowerName.includes('mech')) {
      icon = 'physics';
    } else if (lowerName.includes('code') || lowerName.includes('algorithm') || lowerName.includes('data') || lowerName.includes('computer')) {
      icon = 'code';
    }

    onSave({
      id: id.trim().toUpperCase(),
      name,
      description,
      avgGrade: editCourseRecord ? editCourseRecord.avgGrade : 'A-',
      avgGpa: editCourseRecord ? editCourseRecord.avgGpa : 3.8,
      sections,
      status: 'Active',
      icon,
      topPerformers: editCourseRecord ? editCourseRecord.topPerformers : [
        { name: 'Alex Johnston', dept: 'Physics Dept.', score: 98 },
        { name: 'Sarah Miller', dept: 'Mathematics Dept.', score: 95 }
      ],
      curriculum: editCourseRecord ? editCourseRecord.curriculum : [
        'Course Syllabus Introduction',
        'Midterm Comprehensive Exam',
        'Practical Term Project Submission'
      ]
    }, selectedStudentIds);
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl w-full max-w-xl mx-4 overflow-hidden shadow-2xl animate-scale-up z-10 border border-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-extrabold text-slate-950 font-display">
              {editCourseRecord ? 'Edit Course Definition' : 'New Course Definition'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {/* Row 1: Course Name & ID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Course Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Organic Chemistry"
                className="w-full bg-[#F8FAFC] text-slate-950 font-medium placeholder-slate-400 text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Course ID
              </label>
              <input
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="e.g. CHEM-301"
                disabled={!!editCourseRecord} // Cannot edit ID for existing courses
                className={`w-full bg-[#F8FAFC] text-slate-950 font-medium placeholder-slate-400 text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200 ${
                  editCourseRecord ? 'opacity-50 cursor-not-allowed bg-slate-100' : ''
                }`}
              />
            </div>
          </div>

          {/* Row 2: Location/Sections */}
          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Assigned Sections / Class Location
            </label>
            <input
              type="text"
              value={sections}
              onChange={(e) => setSections(e.target.value)}
              placeholder="e.g. Sections A, B / Main Hall"
              className="w-full bg-[#F8FAFC] text-slate-950 font-medium placeholder-slate-400 text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200"
            />
          </div>

          {/* Row 3: Curriculum Overview Description */}
          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Curriculum Overview
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Summarize the learning objectives..."
              rows={3}
              className="w-full bg-[#F8FAFC] text-slate-950 font-medium placeholder-slate-400 text-sm px-4 py-3 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200 resize-none"
            />
          </div>

          {/* Row 4: Initial Enrollment Checkboxes */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Initial Enrollment
            </label>
            
            {/* Student Search */}
            <div className="relative flex items-center">
              <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="Search student database..."
                className="w-full bg-[#F8FAFC] text-slate-900 placeholder-slate-400 text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-100 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {/* Students Checklist container */}
            <div className="border border-slate-100 rounded-2xl max-h-40 overflow-y-auto divide-y divide-slate-50 bg-[#FAFAFA] p-1.5">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => {
                  const isChecked = selectedStudentIds.includes(student.id);
                  return (
                    <div 
                      key={student.id}
                      onClick={() => handleToggleStudent(student.id)}
                      className="flex items-center gap-3 p-2.5 hover:bg-white rounded-xl transition cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        readOnly
                        className="w-4 h-4 rounded border-slate-300 text-black focus:ring-black accent-black cursor-pointer"
                      />
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-700 uppercase shadow-sm">
                          {student.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 leading-snug">{student.name}</p>
                          <p className="text-[9px] font-medium text-slate-400">
                            Age {student.age} • {student.className}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-center text-xs text-slate-400 py-6 italic">No students matched search</p>
              )}
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-50">
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-bold text-slate-500 hover:text-slate-800 px-5 py-3.5 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-black hover:bg-slate-800 text-white text-sm font-extrabold px-6 py-3.5 rounded-xl shadow-md transition-all active:scale-[0.98]"
            >
              {editCourseRecord ? 'Save Changes' : 'Establish Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
