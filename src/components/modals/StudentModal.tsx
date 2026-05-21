import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useEdu } from '../../context/EduContext';
import type { StudentRecord } from '../../context/EduContext';

interface StudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (studentData: {
    name: string;
    age: number;
    className: string;
    enrolledCourses: string[];
  }) => void;
  editStudentRecord?: StudentRecord | null;
}

export const StudentModal: React.FC<StudentModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editStudentRecord
}) => {
  const { classes, courses } = useEdu();
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [className, setClassName] = useState('');
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

  useEffect(() => {
    if (editStudentRecord) {
      setName(editStudentRecord.name);
      setAge(editStudentRecord.age);
      setClassName(editStudentRecord.className);
      setEnrolledCourses(editStudentRecord.enrolledCourses);
    } else {
      setName('');
      setAge('');
      setClassName('');
      setEnrolledCourses([]);
    }
  }, [editStudentRecord, isOpen]);

  if (!isOpen) return null;

  const handleToggleCourse = (courseId: string) => {
    setEnrolledCourses(prev =>
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || age === '' || !className) {
      alert('Please fill out all fields');
      return;
    }

    onSave({
      name,
      age: Number(age),
      className,
      enrolledCourses
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
      />

      {/* Modal Container */}
      <div className="relative bg-white rounded-3xl w-full max-w-lg mx-4 overflow-hidden shadow-2xl animate-scale-up z-10 border border-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-extrabold text-slate-950 font-display">
              {editStudentRecord ? 'Edit Student Record' : 'Add New Student'}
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
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Student Full Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Student Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
              className="w-full bg-[#F8FAFC] text-slate-900 font-medium placeholder-slate-400 text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200"
            />
          </div>

          {/* Age & Assigned Class */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Age
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="e.g. 16"
                min="1"
                className="w-full bg-[#F8FAFC] text-slate-900 font-medium placeholder-slate-400 text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Assigned Class
              </label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full bg-[#F8FAFC] text-slate-900 font-medium text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200 appearance-none"
              >
                <option value="">Select Class</option>
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.name}>
                    {cls.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Enroll Courses */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Enroll Courses
            </label>
            <div className="border border-slate-100 rounded-2xl p-4 bg-[#F8FAFC] space-y-3">
              {courses.map((course) => {
                const isEnrolled = enrolledCourses.includes(course.id);
                return (
                  <div 
                    key={course.id}
                    onClick={() => handleToggleCourse(course.id)}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={isEnrolled}
                      readOnly
                      className="w-4 h-4 rounded border-slate-300 text-black focus:ring-black accent-black cursor-pointer"
                    />
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">{course.name}</span>
                      <span className="text-[9px] font-semibold text-slate-400 font-mono">({course.id})</span>
                    </div>
                  </div>
                );
              })}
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
              {editStudentRecord ? 'Save Changes' : 'Create Record'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
