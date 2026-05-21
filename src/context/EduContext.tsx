import React, { createContext, useContext, useState, useEffect } from 'react';

// Interfaces for our database
export interface ClassPerformer {
  name: string;
  id: string;
  score: number;
}

export interface ClassRecord {
  id: string;
  name: string;
  enrolledCount: number;
  capacity: number;
  teacherName: string;
  teacherAvatar: string;
  status: 'ACTIVE' | 'FULL';
  room: string;
  level: string; // e.g. Primary School, Middle School, High School
  gpa: number;
  topPerformers: ClassPerformer[];
}

export interface CoursePerformer {
  name: string;
  dept: string;
  score: number;
}

export interface CourseRecord {
  id: string; // e.g. MATH-2024
  name: string;
  description: string;
  enrolledCount: number;
  avgGrade: string; // e.g. A-
  avgGpa: number; // e.g. 3.8
  sections: string; // e.g. "Sections A, B"
  status: 'Active' | 'Inactive';
  icon: 'math' | 'physics' | 'code' | 'default';
  topPerformers: CoursePerformer[];
  curriculum: string[];
}

export interface StudentRecord {
  id: string; // e.g. #STU-202401
  name: string;
  age: number;
  className: string; // e.g. "Grade 11-C"
  coursesCount: number;
  enrolledCourses: string[]; // List of Course IDs
  studentCourses: string[];
}

interface EduContextType {
  classes: ClassRecord[];
  courses: CourseRecord[];
  students: StudentRecord[];
  loading: boolean;

  // Class CRUD
  addClass: (classData: Omit<ClassRecord, 'id' | 'enrolledCount' | 'status'>) => Promise<void>;
  updateClass: (id: string, classData: Partial<ClassRecord>) => Promise<void>;
  deleteClass: (id: string) => Promise<void>;

  // Course CRUD
  addCourse: (courseData: Omit<CourseRecord, 'enrolledCount'>, studentIds?: string[]) => Promise<void>;
  updateCourse: (id: string, courseData: Partial<CourseRecord>, studentIds?: string[]) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;

  // Student CRUD
  addStudent: (studentData: Omit<StudentRecord, 'id' | 'coursesCount'>) => Promise<void>;
  updateStudent: (id: string, studentData: Partial<StudentRecord>) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
}

const EduContext = createContext<EduContextType | undefined>(undefined);

export const EduProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // --- FETCH DATA FROM SQLITE BACKEND API ---
  const fetchData = async () => {
    try {
      setLoading(true);
      const classesRaw = await (await fetch('/api/classes')).json();
      const studentsRaw = await (await fetch('/api/students')).json();
      const coursesRaw = await (await fetch('/api/courses')).json();

      // Parallel fetch of detailed course records to resolve student enrollments
      const coursesDetails = await Promise.all(
        coursesRaw.map(async (c: any) => {
          const res = await fetch(`/api/courses/${c.id}`);
          if (!res.ok) return null;
          return await res.json();
        })
      );
      const validCoursesDetails = coursesDetails.filter(Boolean);

      // Build CourseRecord objects
      const mappedCourses: CourseRecord[] = validCoursesDetails.map((cd: any) => {
        const c = cd.courseInfo;
        let icon: 'math' | 'physics' | 'code' | 'default' = 'default';
        const lowerName = c.name.toLowerCase();
        if (lowerName.includes('math') || lowerName.includes('calculus') || lowerName.includes('algebra')) {
          icon = 'math';
        } else if (lowerName.includes('physics') || lowerName.includes('science') || lowerName.includes('mech')) {
          icon = 'physics';
        } else if (lowerName.includes('code') || lowerName.includes('algorithm') || lowerName.includes('data') || lowerName.includes('computer')) {
          icon = 'code';
        }

        const defaultCurriculum = [
          'Syllabus introduction & core guidelines',
          'Midterm comprehensive examination',
          'Practical semester capstone project presentation'
        ];

        return {
          id: `course-${c.id}`,
          name: c.name,
          description: `${c.name} Comprehensive Curriculum`,
          enrolledCount: cd.totalStudents,
          avgGrade: 'A-',
          avgGpa: 3.7,
          sections: 'Sections A, B',
          status: 'Active',
          icon,
          topPerformers: cd.studentsList.slice(0, 2).map((s: any, idx: number) => ({
            name: s.name,
            dept: 'Science Dept.',
            score: 98 - idx * 3
          })),
          curriculum: defaultCurriculum
        };
      });

      // Build StudentRecord objects
      const mappedStudents: StudentRecord[] = studentsRaw.map((s: any) => {
        const classRecord = classesRaw.find((c: any) => c.id === s.classId);
        const enrolledCourseIds = validCoursesDetails
          .filter((cd: any) => cd.studentsList.some((st: any) => st.id === s.id))
          .map((cd: any) => `course-${cd.courseInfo.id}`);

        return {
          id: `student-${s.id}`,
          name: s.name,
          age: s.age,
          className: classRecord ? classRecord.name : 'Unassigned Class',
          enrolledCourses: enrolledCourseIds,
          coursesCount: enrolledCourseIds.length
        };
      });

      // Build ClassRecord objects
      const mappedClasses: ClassRecord[] = classesRaw.map((c: any) => {
        const classStudents = studentsRaw.filter((s: any) => s.classId === c.id);
        const teacherNames = ['Mrs. Sarah Jenkins', 'Mr. Robert Chen', 'Ms. Elena Gilbert', 'Dr. Marcus Vance'];
        const rooms = ['Lab A-102', 'Room 105', 'Main Hall', 'Lab B-204'];
        const levels = ['Primary School', 'Middle School', 'High School'];

        return {
          id: `class-${c.id}`,
          name: c.name,
          level: levels[c.id % levels.length],
          room: rooms[c.id % rooms.length],
          teacherName: teacherNames[c.id % teacherNames.length],
          teacherAvatar: `https://images.unsplash.com/photo-${1544005313 + c.id % 50}-94ddf0286df2?w=100&h=100&fit=crop&crop=face`,
          capacity: 30,
          enrolledCount: classStudents.length,
          gpa: 3.5 + (c.id % 5) * 0.1,
          status: classStudents.length >= 30 ? 'FULL' : 'ACTIVE',
          topPerformers: classStudents.slice(0, 2).map((s: any, idx: number) => ({
            name: s.name,
            id: `#STU-${s.id}`,
            score: 95 - idx * 2
          }))
        };
      });

      setClasses(mappedClasses);
      setStudents(mappedStudents);
      setCourses(mappedCourses);
    } catch (err) {
      console.error("Error fetching data from API:", err);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchData();
  }, []);

  // --- CRUD FUNCTIONS ---

  // Classes
  const addClass = async (classData: Omit<ClassRecord, 'id' | 'enrolledCount' | 'status'>) => {
    try {
      const res = await fetch('/api/classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: classData.name })
      });
      if (res.ok) {
        await fetchData();
      }
    } catch (err) {
      console.error("Error creating class:", err);
    }
  };

  const updateClass = async (id: string, classData: Partial<ClassRecord>) => {
    try {
      const numericId = parseInt(id.replace('class-', ''));
      if (isNaN(numericId)) {
        console.error('updateClass: invalid id', id);
        return;
      }
      const res = await fetch(`/api/classes/${numericId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: classData.name })
      });
      if (res.ok) {
        await fetchData();
      } else {
        const errBody = await res.json().catch(() => ({}));
        console.error('updateClass API error:', res.status, errBody);
      }
    } catch (err) {
      console.error("Error updating class:", err);
    }
  };

  const deleteClass = async (id: string) => {
    try {
      const numericId = parseInt(id.replace('class-', ''));
      const res = await fetch(`/api/classes/${numericId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        await fetchData();
      }
    } catch (err) {
      console.error("Error deleting class:", err);
    }
  };

  // Courses
  const addCourse = async (courseData: Omit<CourseRecord, 'enrolledCount'>, studentIds?: string[]) => {
    try {
      const numericStudentIds = studentIds?.map(sid => parseInt(sid.replace('student-', ''))) || [];
      const res = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: courseData.name,
          studentIds: numericStudentIds
        })
      });
      if (res.ok) {
        await fetchData();
      }
    } catch (err) {
      console.error("Error creating course:", err);
    }
  };

  const updateCourse = async (id: string, courseData: Partial<CourseRecord>, studentIds?: string[]) => {
    try {
      const numericId = parseInt(id.replace('course-', ''));
      if (isNaN(numericId)) {
        console.error('updateCourse: invalid id', id);
        return;
      }
      const numericStudentIds = studentIds?.map(sid => parseInt(sid.replace('student-', '')));

      const body: any = {};
      if (courseData.name !== undefined) body.name = courseData.name;
      if (numericStudentIds !== undefined) body.studentIds = numericStudentIds;

      const res = await fetch(`/api/courses/${numericId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        await fetchData();
      } else {
        const errBody = await res.json().catch(() => ({}));
        console.error('updateCourse API error:', res.status, errBody);
      }
    } catch (err) {
      console.error("Error updating course:", err);
    }
  };

  const deleteCourse = async (id: string) => {
    try {
      const numericId = parseInt(id.replace('course-', ''));
      const res = await fetch(`/api/courses/${numericId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        await fetchData();
      }
    } catch (err) {
      console.error("Error deleting course:", err);
    }
  };

  // Students
  const addStudent = async (studentData: Omit<StudentRecord, 'id' | 'coursesCount'>) => {
    try {
      // Find class numeric ID by matching the selected class name
      const classesRaw = await (await fetch('/api/classes')).json();
      const classRec = classesRaw.find((c: any) => c.name === studentData.className);
      const classId = classRec ? classRec.id : (classesRaw[0]?.id || 1);

      // Step 1: Create student with NO courses first to avoid the backend id:null setCourses validation bug
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: studentData.name,
          age: studentData.age,
          classId,
          courseIds: studentData.studentCourses // Keep empty during creation
        })
      });

      if (res.ok) {
        // Step 2: Fetch the fresh list to find the newly created student's ID
        const studentsRaw = await (await fetch('/api/students')).json();
        // Find the student with the highest numeric ID
        const studentIds = studentsRaw.map((s: any) => s.id);
        const newStudentId = studentIds.length > 0 ? Math.max(...studentIds) : null;

        // Step 3: If there are courses selected, associate them using PUT
        if (newStudentId && studentData.enrolledCourses.length > 0) {
          const courseIds = studentData.enrolledCourses.map(cid => parseInt(cid.replace('course-', '')));
          await fetch(`/api/students/${newStudentId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              courseIds
            })
          });
        }

        await fetchData();
      }
    } catch (err) {
      console.error("Error creating student:", err);
    }
  };

  const updateStudent = async (id: string, studentData: Partial<StudentRecord>) => {
    try {
      const numericId = parseInt(id.replace('student-', ''));
      const body: any = {};
      if (studentData.name !== undefined) body.name = studentData.name;
      if (studentData.age !== undefined) body.age = studentData.age;

      if (studentData.className !== undefined) {
        const classesRaw = await (await fetch('/api/classes')).json();
        const classRec = classesRaw.find((c: any) => c.name === studentData.className);
        body.classId = classRec ? classRec.id : null;
      }

      if (studentData.enrolledCourses !== undefined) {
        body.courseIds = studentData.enrolledCourses.map(cid => parseInt(cid.replace('course-', '')));
      }

      const res = await fetch(`/api/students/${numericId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        await fetchData();
      }
    } catch (err) {
      console.error("Error updating student:", err);
    }
  };

  const deleteStudent = async (id: string) => {
    try {
      const numericId = parseInt(id.replace('student-', ''));
      const res = await fetch(`/api/students/${numericId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        await fetchData();
      }
    } catch (err) {
      console.error("Error deleting student:", err);
    }
  };

  return (
    <EduContext.Provider
      value={{
        classes,
        courses,
        students,
        loading,
        addClass,
        updateClass,
        deleteClass,
        addCourse,
        updateCourse,
        deleteCourse,
        addStudent,
        updateStudent,
        deleteStudent
      }}
    >
      {children}
    </EduContext.Provider>
  );
};

export const useEdu = () => {
  const context = useContext(EduContext);
  if (!context) {
    throw new Error('useEdu must be used within an EduProvider');
  }
  return context;
};
