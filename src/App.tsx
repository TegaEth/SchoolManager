import React, { useState } from 'react';
import { EduProvider, useEdu } from './context/EduContext';

function BasicManager() {
  const {
    classes,
    addClass,
    updateClass,
    deleteClass,
    courses,
    addCourse,
    updateCourse,
    deleteCourse,
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    loading
  } = useEdu();

  // Active section tab
  const [activeTab, setActiveTab] = useState<'classes' | 'students' | 'courses'>('classes');

  // --- CLASS FORM STATE ---
  const [newClassName, setNewClassName] = useState('');
  const [editingClassId, setEditingClassId] = useState<string | null>(null);
  const [editingClassName, setEditingClassName] = useState('');

  // --- COURSE FORM STATE ---
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseStudentIds, setNewCourseStudentIds] = useState<string[]>([]);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [editingCourseName, setEditingCourseName] = useState('');
  const [editingCourseStudentIds, setEditingCourseStudentIds] = useState<string[]>([]);

  // --- STUDENT FORM STATE ---
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentAge, setNewStudentAge] = useState<number | ''>('');
  const [newStudentClass, setNewStudentClass] = useState('');
  const [newStudentCourses, setNewStudentCourses] = useState<string[]>([]);

  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [editingStudentName, setEditingStudentName] = useState('');
  const [editingStudentAge, setEditingStudentAge] = useState<number | ''>('');
  const [editingStudentClass, setEditingStudentClass] = useState('');
  const [editingStudentCourses, setEditingStudentCourses] = useState<string[]>([]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="text-lg font-bold text-slate-600 animate-pulse">Loading SQLite Database...</div>
      </div>
    );
  }

  // --- CLASS ACTIONS ---
  const handleAddClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) {
      alert('Class name is required');
      return;
    }
    await addClass({
      name: newClassName,
      level: 'Primary School',
      room: 'Room 101',
      teacherName: 'Mrs. Sarah Jenkins',
      teacherAvatar: '',
      capacity: 30,
      gpa: 3.5,
      topPerformers: []
    });
    setNewClassName('');
  };

  const handleStartEditClass = (cls: any) => {
    setEditingClassId(cls.id);
    setEditingClassName(cls.name);
  };

  const handleSaveClass = async (id: string) => {
    if (!editingClassName.trim()) {
      alert('Class name is required');
      return;
    }
    await updateClass(id, { name: editingClassName });
    setEditingClassId(null);
  };

  // --- COURSE ACTIONS ---
  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseName.trim()) {
      alert('Course name is required');
      return;
    }
    await addCourse({
      id: `course-${Date.now()}`,
      name: newCourseName,
      description: 'Basic Course',
      avgGrade: 'A',
      avgGpa: 4.0,
      status: 'Active',
      icon: 'default',
      topPerformers: [],
      curriculum: [],
      sections: 'Section A'
    }, newCourseStudentIds);
    setNewCourseName('');
    setNewCourseStudentIds([]);
  };

  const handleStartEditCourse = (course: any) => {
    setEditingCourseId(course.id);
    setEditingCourseName(course.name);
    // Find students enrolled in this course
    const enrolledStudents = students
      .filter(s => s.enrolledCourses.includes(course.id))
      .map(s => s.id);
    setEditingCourseStudentIds(enrolledStudents);
  };

  const handleSaveCourse = async (id: string) => {
    if (!editingCourseName.trim()) {
      alert('Course name is required');
      return;
    }
    await updateCourse(id, { name: editingCourseName }, editingCourseStudentIds);
    setEditingCourseId(null);
  };

  // --- STUDENT ACTIONS ---
  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim() || newStudentAge === '' || !newStudentClass) {
      alert('Name, Age, and Assigned Class are required');
      return;
    }
    await addStudent({
      name: newStudentName,
      age: Number(newStudentAge),
      className: newStudentClass,
      enrolledCourses: newStudentCourses,
      studentCourses: newStudentCourses
    });
    setNewStudentName('');
    setNewStudentAge('');
    setNewStudentClass('');
    setNewStudentCourses([]);
  };

  const handleStartEditStudent = (stud: any) => {
    setEditingStudentId(stud.id);
    setEditingStudentName(stud.name);
    setEditingStudentAge(stud.age);
    setEditingStudentClass(stud.className);
    setEditingStudentCourses(stud.enrolledCourses);
  };

  const handleSaveStudent = async (id: string) => {
    if (!editingStudentName.trim() || editingStudentAge === '' || !editingStudentClass) {
      alert('Name, Age, and Assigned Class are required');
      return;
    }
    await updateStudent(id, {
      name: editingStudentName,
      age: Number(editingStudentAge),
      className: editingStudentClass,
      enrolledCourses: editingStudentCourses
    });
    setEditingStudentId(null);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 p-6 md:p-12 font-sans">
      <header className="border-b border-slate-200 pb-6 mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">EduManager Admin Panel</h1>
        <p className="text-sm text-slate-500 mt-1">SQLite Backend Database Connect Panel</p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 mb-8 pb-px">
        {(['classes', 'students', 'courses'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-semibold text-sm capitalize transition border-b-2 -mb-px ${activeTab === tab
              ? 'border-black text-black font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
          >
            {tab} ({tab === 'classes' ? classes.length : tab === 'students' ? students.length : courses.length})
          </button>
        ))}
      </div>

      {/* Main Sections */}
      {activeTab === 'classes' && (
        <div className="space-y-12">
          {/* Add Form */}
          <form onSubmit={handleAddClass} className="bg-slate-50 p-6 rounded-xl border border-slate-200 max-w-lg">
            <h3 className="text-lg font-bold mb-4">Create New Class Row</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Class Name</label>
                <input
                  type="text"
                  placeholder="e.g. Science Class A"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:border-black text-sm"
                />
              </div>
              <button type="submit" className="w-full bg-black text-white py-2 text-sm font-semibold rounded hover:bg-slate-800 transition">
                Create Class
              </button>
            </div>
          </form>

          {/* Dump Data */}
          <div>
            <h3 className="text-lg font-bold mb-4">Class Directory Raw Data</h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                    <th className="px-6 py-3">Internal ID</th>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {classes.map(cls => (
                    <tr key={cls.id} className="border-b border-slate-200 last:border-0 hover:bg-slate-50">
                      <td className="px-6 py-4 font-mono text-xs">{cls.id}</td>
                      <td className="px-6 py-4">
                        {editingClassId === cls.id ? (
                          <input
                            type="text"
                            value={editingClassName}
                            onChange={(e) => setEditingClassName(e.target.value)}
                            className="px-2 py-1 border border-slate-300 rounded text-sm focus:outline-none"
                          />
                        ) : (
                          <span className="font-semibold">{cls.name}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        {editingClassId === cls.id ? (
                          <>
                            <button
                              onClick={() => handleSaveClass(cls.id)}
                              className="bg-emerald-600 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-emerald-700 transition"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingClassId(null)}
                              className="bg-slate-200 text-slate-800 px-3 py-1 rounded text-xs font-semibold hover:bg-slate-300 transition"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleStartEditClass(cls)}
                              className="bg-slate-900 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-slate-800 transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                if (confirm('Delete this class record?')) deleteClass(cls.id);
                                // alert("Class deleted successfully");
                                // deleteClass(cls.id);
                              }}
                              className="bg-red-600 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-red-700 transition"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                  {classes.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-6 py-8 text-center text-slate-400">
                        No class records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'courses' && (
        <div className="space-y-12">
          {/* Add Form */}
          <form onSubmit={handleAddCourse} className="bg-slate-50 p-6 rounded-xl border border-slate-200 max-w-lg">
            <h3 className="text-lg font-bold mb-4">Create New Course Row</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Course Name</label>
                <input
                  type="text"
                  placeholder="e.g. Physics II"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:border-black text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Assign Initial Students</label>
                <div className="border border-slate-200 rounded p-3 bg-white space-y-2 max-h-40 overflow-y-auto">
                  {students.map(s => (
                    <label key={s.id} className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newCourseStudentIds.includes(s.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewCourseStudentIds(prev => [...prev, s.id]);
                          } else {
                            setNewCourseStudentIds(prev => prev.filter(id => id !== s.id));
                          }
                        }}
                      />
                      <span>{s.name} (Age: {s.age})</span>
                    </label>
                  ))}
                  {students.length === 0 && (
                    <span className="text-slate-400 text-xs italic">Create students first to enroll them</span>
                  )}
                </div>
              </div>

              <button type="submit" className="w-full bg-black text-white py-2 text-sm font-semibold rounded hover:bg-slate-800 transition">
                Create Course
              </button>
            </div>
          </form>

          {/* Dump Data */}
          <div>
            <h3 className="text-lg font-bold mb-4">Course Directory Raw Data</h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                    <th className="px-6 py-3">Internal ID</th>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Enrolled Count</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map(course => (
                    <tr key={course.id} className="border-b border-slate-200 last:border-0 hover:bg-slate-50">
                      <td className="px-6 py-4 font-mono text-xs">{course.id}</td>
                      <td className="px-6 py-4">
                        {editingCourseId === course.id ? (
                          <div className="space-y-3">
                            <input
                              type="text"
                              value={editingCourseName}
                              onChange={(e) => setEditingCourseName(e.target.value)}
                              className="px-2 py-1 border border-slate-300 rounded text-sm focus:outline-none"
                            />
                            <div className="border border-slate-200 rounded p-2 bg-white space-y-1 max-h-28 overflow-y-auto">
                              {students.map(s => (
                                <label key={s.id} className="flex items-center gap-2 text-xs cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={editingCourseStudentIds.includes(s.id)}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setEditingCourseStudentIds(prev => [...prev, s.id]);
                                      } else {
                                        setEditingCourseStudentIds(prev => prev.filter(id => id !== s.id));
                                      }
                                    }}
                                  />
                                  <span>{s.name}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <span className="font-semibold">{course.name}</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 bg-slate-100 rounded text-xs font-bold text-slate-600">
                          {course.enrolledCount} Students
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        {editingCourseId === course.id ? (
                          <>
                            <button
                              onClick={() => handleSaveCourse(course.id)}
                              className="bg-emerald-600 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-emerald-700 transition"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingCourseId(null)}
                              className="bg-slate-200 text-slate-800 px-3 py-1 rounded text-xs font-semibold hover:bg-slate-300 transition"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleStartEditCourse(course)}
                              className="bg-slate-900 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-slate-800 transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                if (confirm('Delete this course record?')) deleteCourse(course.id);
                              }}
                              className="bg-red-600 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-red-700 transition"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                  {courses.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-slate-400">
                        No course records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'students' && (
        <div className="space-y-12">
          {/* Add Form */}
          <form onSubmit={handleAddStudent} className="bg-slate-50 p-6 rounded-xl border border-slate-200 max-w-lg">
            <h3 className="text-lg font-bold mb-4">Create New Student Row</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Student Name</label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:border-black text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Age</label>
                <input
                  type="number"
                  placeholder="e.g. 16"
                  value={newStudentAge}
                  onChange={(e) => setNewStudentAge(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:border-black text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Assigned Class</label>
                <select
                  value={newStudentClass}
                  onChange={(e) => setNewStudentClass(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:border-black text-sm bg-white"
                >
                  <option value="">Select Class</option>
                  {classes.map(cls => (
                    <option key={cls.id} value={cls.name}>{cls.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Enroll Courses</label>
                <div className="border border-slate-200 rounded p-3 bg-white space-y-2 max-h-40 overflow-y-auto">
                  {courses.map(course => (
                    <label key={course.id} className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newStudentCourses.includes(course.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewStudentCourses(prev => [...prev, course.id]);
                          } else {
                            setNewStudentCourses(prev => prev.filter(id => id !== course.id));
                          }
                        }}
                      />
                      <span>{course.name}</span>
                    </label>
                  ))}
                  {courses.length === 0 && (
                    <span className="text-slate-400 text-xs italic">Create courses first to enroll student</span>
                  )}
                </div>
              </div>

              <button type="submit" className="w-full bg-black text-white py-2 text-sm font-semibold rounded hover:bg-slate-800 transition">
                Create Student
              </button>
            </div>
          </form>

          {/* Dump Data */}
          <div>
            <h3 className="text-lg font-bold mb-4">Student Directory Raw Data</h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                    <th className="px-6 py-3">Internal ID</th>
                    <th className="px-6 py-3">Student Details</th>
                    <th className="px-6 py-3">Courses Enrolled</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(stud => (
                    <tr key={stud.id} className="border-b border-slate-200 last:border-0 hover:bg-slate-50">
                      <td className="px-6 py-4 font-mono text-xs">{stud.id}</td>
                      <td className="px-6 py-4">
                        {editingStudentId === stud.id ? (
                          <div className="space-y-3">
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-0.5">Name</label>
                              <input
                                type="text"
                                value={editingStudentName}
                                onChange={(e) => setEditingStudentName(e.target.value)}
                                className="px-2 py-1 border border-slate-300 rounded text-sm focus:outline-none w-full"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-0.5">Age</label>
                              <input
                                type="number"
                                value={editingStudentAge}
                                onChange={(e) => setEditingStudentAge(e.target.value === '' ? '' : Number(e.target.value))}
                                className="px-2 py-1 border border-slate-300 rounded text-sm focus:outline-none w-full"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-0.5">Assigned Class</label>
                              <select
                                value={editingStudentClass}
                                onChange={(e) => setEditingStudentClass(e.target.value)}
                                className="px-2 py-1 border border-slate-300 rounded text-sm focus:outline-none w-full bg-white"
                              >
                                <option value="">Select Class</option>
                                {classes.map(cls => (
                                  <option key={cls.id} value={cls.name}>{cls.name}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div className="font-semibold text-base text-slate-900">{stud.name}</div>
                            <div className="text-xs text-slate-500">
                              Age: <span className="font-medium text-slate-700">{stud.age}</span> | Class: <span className="font-medium text-slate-700">{stud.className || 'None'}</span>
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {editingStudentId === stud.id ? (
                          <div className="border border-slate-200 rounded p-2 bg-white space-y-1 max-h-32 overflow-y-auto">
                            {courses.map(course => (
                              <label key={course.id} className="flex items-center gap-2 text-xs cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={editingStudentCourses.includes(course.id)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setEditingStudentCourses(prev => [...prev, course.id]);
                                    } else {
                                      setEditingStudentCourses(prev => prev.filter(id => id !== course.id));
                                    }
                                  }}
                                />
                                <span>{course.name}</span>
                              </label>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-1">
                            {stud.enrolledCourses.map(cid => {
                              const courseObj = courses.find(c => c.id === cid);
                              return (
                                <span key={cid} className="px-2 py-0.5 bg-slate-100 rounded text-[11px] font-medium text-slate-600">
                                  {courseObj ? courseObj.name : cid}
                                </span>
                              );
                            })}
                            {stud.enrolledCourses.length === 0 && (
                              <span className="text-xs text-slate-400 italic">No courses</span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        {editingStudentId === stud.id ? (
                          <>
                            <button
                              onClick={() => handleSaveStudent(stud.id)}
                              className="bg-emerald-600 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-emerald-700 transition"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingStudentId(null)}
                              className="bg-slate-200 text-slate-800 px-3 py-1 rounded text-xs font-semibold hover:bg-slate-300 transition"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleStartEditStudent(stud)}
                              className="bg-slate-900 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-slate-800 transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                if (confirm('Delete this student record?')) deleteStudent(stud.id);
                              }}
                              className="bg-red-600 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-red-700 transition"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                  {students.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-slate-400">
                        No student records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <EduProvider>
      <BasicManager />
    </EduProvider>
  );
}
