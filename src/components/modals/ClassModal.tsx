import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { ClassRecord } from '../../context/EduContext';

interface ClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (classData: {
    name: string;
    level: string;
    room: string;
    teacherName: string;
    teacherAvatar: string;
    capacity: number;
    gpa: number;
    topPerformers: any[];
  }) => void;
  editClassRecord?: ClassRecord | null;
}

export const ClassModal: React.FC<ClassModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editClassRecord
}) => {
  const [name, setName] = useState('');
  const [level, setLevel] = useState('Primary School');
  const [room, setRoom] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [capacity, setCapacity] = useState(30);

  const teacherAvatars: Record<string, string> = {
    'Mrs. Sarah Jenkins': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    'Mr. Robert Chen': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
    'Ms. Elena Gilbert': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    'Dr. Marcus Vance': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
  };

  useEffect(() => {
    if (editClassRecord) {
      setName(editClassRecord.name);
      setLevel(editClassRecord.level);
      setRoom(editClassRecord.room);
      setTeacherName(editClassRecord.teacherName);
      setCapacity(editClassRecord.capacity);
    } else {
      setName('');
      setLevel('Primary School');
      setRoom('');
      setTeacherName('');
      setCapacity(30);
    }
  }, [editClassRecord, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      alert('Class name is required');
      return;
    }

    const avatar = teacherAvatars[teacherName] || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face';

    onSave({
      name,
      level,
      room,
      teacherName,
      teacherAvatar: avatar,
      capacity,
      gpa: editClassRecord ? editClassRecord.gpa : 3.5, // Preserve or default GPA
      topPerformers: editClassRecord ? editClassRecord.topPerformers : []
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
              {editClassRecord ? 'Edit Class Record' : 'New Class Record'}
            </h3>
            <p className="text-xs font-semibold text-slate-400 mt-1">
              Configure academic section parameters
            </p>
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
          {/* Class Designation */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Class Designation
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Grade 11 - Computing"
              className="w-full bg-[#F8FAFC] text-slate-900 font-medium placeholder-slate-400 text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200"
            />
          </div>

          {/* Academic Level & Room/Lab */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Academic Level
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full bg-[#F8FAFC] text-slate-900 font-medium text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200 appearance-none"
              >
                <option value="Primary School">Primary School</option>
                <option value="Middle School">Middle School</option>
                <option value="High School">High School</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Room / Lab
              </label>
              <input
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                placeholder="e.g., Lab A-102"
                className="w-full bg-[#F8FAFC] text-slate-900 font-medium placeholder-slate-400 text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200"
              />
            </div>
          </div>

          {/* Teacher Assignment & Capacity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Assign Lead Educator
              </label>
              <select
                value={teacherName}
                onChange={(e) => setTeacherName(e.target.value)}
                className="w-full bg-[#F8FAFC] text-slate-900 font-medium text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200 appearance-none"
              >
                <option value="">Select a teacher...</option>
                <option value="Mrs. Sarah Jenkins">Mrs. Sarah Jenkins</option>
                <option value="Mr. Robert Chen">Mr. Robert Chen</option>
                <option value="Ms. Elena Gilbert">Ms. Elena Gilbert</option>
                <option value="Dr. Marcus Vance">Dr. Marcus Vance</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Capacity Limit
              </label>
              <input
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(parseInt(e.target.value) || 30)}
                placeholder="e.g. 30"
                min="1"
                className="w-full bg-[#F8FAFC] text-slate-900 font-medium placeholder-slate-400 text-sm px-4 py-3.5 rounded-xl border border-slate-100 focus:bg-white focus:border-slate-300 focus:outline-none transition-all duration-200"
              />
            </div>
          </div>

          {/* Buttons Footer */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-50">
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-bold text-slate-500 hover:text-slate-800 px-5 py-3.5 transition"
            >
              Discard
            </button>
            <button
              type="submit"
              className="bg-black hover:bg-slate-800 text-white text-sm font-extrabold px-6 py-3.5 rounded-xl shadow-md transition-all active:scale-[0.98]"
            >
              {editClassRecord ? 'Save Changes' : 'Create Class'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
