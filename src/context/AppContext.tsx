import React, { createContext, useContext, useState } from 'react';
import { 
  Student, Teacher, Classroom, ClassGroup, ScheduleSlot, 
  Package, Enrollment, Payment, Attendance, Exam, Notification, Subject, Parent, OrgSettings
} from '../types';
import * as initialData from '../data/mockData';

interface AppContextType {
  orgSettings: OrgSettings;
  students: Student[];
  teachers: Teacher[];
  classrooms: Classroom[];
  classes: ClassGroup[];
  scheduleSlots: ScheduleSlot[];
  packages: Package[];
  enrollments: Enrollment[];
  payments: Payment[];
  attendances: Attendance[];
  exams: Exam[];
  notifications: Notification[];
  subjects: Subject[];
  parents: Parent[];

  updateOrgSettings: (settings: Partial<OrgSettings>) => void;

  addStudent: (student: Omit<Student, 'id' | 'createdAt'>, parentData?: any) => void;
  updateStudent: (id: string, data: Partial<Student>) => void;
  archiveStudent: (id: string) => void;
  deleteStudent: (id: string) => void;

  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  updateTeacher: (id: string, data: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;

  addClassroom: (classroom: Omit<Classroom, 'id'>) => void;
  updateClassroom: (id: string, data: Partial<Classroom>) => void;

  addClassGroup: (classGroup: Omit<ClassGroup, 'id' | 'studentIds'>) => void;
  updateClassGroup: (id: string, data: Partial<ClassGroup>) => void;
  deleteClassGroup: (id: string) => void;

  addPayment: (payment: Omit<Payment, 'id' | 'receiptNumber'>) => void;
  markAttendance: (attendance: Omit<Attendance, 'id'>) => void;
  addEnrollment: (enrollment: Omit<Enrollment, 'id' | 'enrolledAt'>) => void;
  removeEnrollment: (enrollmentId: string) => void;
  addExam: (exam: Omit<Exam, 'id' | 'results'>) => void;
  updateExam: (id: string, data: Partial<Exam>) => void;
  addScheduleSlot: (slot: Omit<ScheduleSlot, 'id'>) => void;

  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  getStudentEnrollments: (studentId: string) => Enrollment[];
  getStudentPayments: (studentId: string) => Payment[];
  getStudentAttendance: (studentId: string) => Attendance[];
  getClassStudents: (classId: string) => Student[];
  getTeacherClasses: (teacherId: string) => ClassGroup[];
  getClassroomSchedule: (classroomId: string) => ScheduleSlot[];
  detectScheduleConflict: (newSlot: Partial<ScheduleSlot>) => { hasConflict: boolean; reason: string };
  getUnreadNotificationsCount: () => number;
  getDashboardStats: () => any;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [orgSettings, setOrgSettings] = useState<OrgSettings>({
    name: 'EduOps Alger Centre',
    shortName: 'EduOps',
    primaryColor: '#1e293b',
    logoUrl: null,
  });

  const [students, setStudents] = useState<Student[]>(initialData.students);
  const [teachers, setTeachers] = useState<Teacher[]>(initialData.teachers);
  const [classrooms, setClassrooms] = useState<Classroom[]>(initialData.classrooms);
  const [classes, setClasses] = useState<ClassGroup[]>(initialData.classes);
  const [scheduleSlots, setScheduleSlots] = useState<ScheduleSlot[]>(initialData.scheduleSlots);
  const [packages, setPackages] = useState<Package[]>(initialData.packages);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(initialData.enrollments);
  const [payments, setPayments] = useState<Payment[]>(initialData.payments);
  const [attendances, setAttendances] = useState<Attendance[]>(initialData.attendances);
  const [exams, setExams] = useState<Exam[]>(initialData.exams);
  const [notifications, setNotifications] = useState<Notification[]>(initialData.notifications);
  const [subjects, setSubjects] = useState<Subject[]>(initialData.subjects);
  const [parents, setParents] = useState<Parent[]>(initialData.parents);

  const updateOrgSettings = (settings: Partial<OrgSettings>) => {
    setOrgSettings(prev => ({ ...prev, ...settings }));
  };

  const addStudent = (studentData: Omit<Student, 'id' | 'createdAt'>, parentData?: any) => {
    let parentId = studentData.parentId;
    if (parentData && parentData.isNew) {
      parentId = `PAR-${Date.now()}`;
      setParents(prev => [...prev, {
        id: parentId,
        firstName: parentData.firstName,
        lastName: parentData.lastName,
        phone: parentData.phone,
        email: parentData.email,
        occupation: parentData.occupation || '',
        studentIds: []
      }]);
    }
    const id = `STU-${Date.now()}`;
    const newStudent: Student = {
      ...studentData,
      id,
      parentId,
      createdAt: new Date().toISOString(),
      enrolledClassIds: [],
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (id: string, data: Partial<Student>) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  };

  const archiveStudent = (id: string) => {
    updateStudent(id, { status: 'archived' });
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    setEnrollments(prev => prev.filter(e => e.studentId !== id));
    setPayments(prev => prev.filter(p => p.studentId !== id));
    setAttendances(prev => prev.filter(a => a.studentId !== id));
  };

  const addTeacher = (teacher: Omit<Teacher, 'id'>) => {
    setTeachers(prev => [...prev, { ...teacher, id: `TCH-${Date.now()}` }]);
  };

  const updateTeacher = (id: string, data: Partial<Teacher>) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
  };

  const deleteTeacher = (id: string) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
  };

  const addClassroom = (classroom: Omit<Classroom, 'id'>) => {
    setClassrooms(prev => [...prev, { ...classroom, id: `RM-${Date.now()}` }]);
  };

  const updateClassroom = (id: string, data: Partial<Classroom>) => {
    setClassrooms(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
  };

  const addClassGroup = (classGroup: Omit<ClassGroup, 'id' | 'studentIds'>) => {
    setClasses(prev => [...prev, { ...classGroup, id: `CLS-${Date.now()}`, studentIds: [] }]);
  };

  const updateClassGroup = (id: string, data: Partial<ClassGroup>) => {
    setClasses(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
  };

  const deleteClassGroup = (id: string) => {
    setClasses(prev => prev.filter(c => c.id !== id));
  }

  const addPayment = (payment: Omit<Payment, 'id' | 'receiptNumber'>) => {
    const id = `PAY-${Date.now()}`;
    const newPayment: Payment = {
      ...payment,
      id,
      receiptNumber: `REC-${new Date().getFullYear()}${String(new Date().getMonth()+1).padStart(2, '0')}-${Math.floor(Math.random() * 1000)}`
    };
    setPayments(prev => [...prev, newPayment]);
    
    // Update enrollment
    setEnrollments(prev => prev.map(e => {
      if (e.id === payment.enrollmentId) {
        const newPaid = e.amountPaid + payment.amount;
        const newStatus = newPaid >= e.totalAmount ? 'paid' : (newPaid > 0 ? 'partial' : 'pending');
        return { ...e, amountPaid: newPaid, status: newStatus as any };
      }
      return e;
    }));
  };

  const markAttendance = (attendance: Omit<Attendance, 'id'>) => {
    setAttendances(prev => [...prev, { ...attendance, id: `ATT-${Date.now()}` }]);
  };

  const addEnrollment = (enrollment: Omit<Enrollment, 'id' | 'enrolledAt'>) => {
    const id = `ENR-${Date.now()}`;
    setEnrollments(prev => [...prev, { ...enrollment, id, enrolledAt: new Date().toISOString() }]);
    // Add student to class
    updateClassGroup(enrollment.classId, {
      studentIds: [...(classes.find(c => c.id === enrollment.classId)?.studentIds || []), enrollment.studentId]
    });
    // Add class to student
    updateStudent(enrollment.studentId, {
      enrolledClassIds: [...(students.find(s => s.id === enrollment.studentId)?.enrolledClassIds || []), enrollment.classId]
    });
  };

  const removeEnrollment = (enrollmentId: string) => {
    const enrollment = enrollments.find(e => e.id === enrollmentId);
    if (!enrollment) return;
    setEnrollments(prev => prev.filter(e => e.id !== enrollmentId));
    
    // Remove student from class
    updateClassGroup(enrollment.classId, {
      studentIds: (classes.find(c => c.id === enrollment.classId)?.studentIds || []).filter(id => id !== enrollment.studentId)
    });
    // Remove class from student
    updateStudent(enrollment.studentId, {
      enrolledClassIds: (students.find(s => s.id === enrollment.studentId)?.enrolledClassIds || []).filter(id => id !== enrollment.classId)
    });
  }

  const addExam = (exam: Omit<Exam, 'id' | 'results'>) => {
    setExams(prev => [...prev, { ...exam, id: `EXM-${Date.now()}`, results: [] }]);
  };

  const updateExam = (id: string, data: Partial<Exam>) => {
    setExams(prev => prev.map(e => e.id === id ? { ...e, ...data } : e));
  };

  const addScheduleSlot = (slot: Omit<ScheduleSlot, 'id'>) => {
    setScheduleSlots(prev => [...prev, { ...slot, id: `SCH-${Date.now()}` }]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const getStudentEnrollments = (studentId: string) => enrollments.filter(e => e.studentId === studentId);
  const getStudentPayments = (studentId: string) => payments.filter(p => p.studentId === studentId);
  const getStudentAttendance = (studentId: string) => attendances.filter(a => a.studentId === studentId);
  const getClassStudents = (classId: string) => students.filter(s => s.enrolledClassIds.includes(classId));
  const getTeacherClasses = (teacherId: string) => classes.filter(c => c.teacherId === teacherId);
  const getClassroomSchedule = (classroomId: string) => {
    const classIds = classes.filter(c => c.classroomId === classroomId).map(c => c.id);
    return scheduleSlots.filter(s => classIds.includes(s.classId));
  };

  const detectScheduleConflict = (newSlot: Partial<ScheduleSlot>) => {
    if (!newSlot.classId || !newSlot.dayOfWeek || !newSlot.startTime || !newSlot.endTime) return { hasConflict: false, reason: '' };
    
    const cls = classes.find(c => c.id === newSlot.classId);
    if (!cls) return { hasConflict: false, reason: '' };
    
    // Check room conflict
    const roomSlots = getClassroomSchedule(cls.classroomId);
    for (const s of roomSlots) {
      if (s.dayOfWeek === newSlot.dayOfWeek) {
        if ((newSlot.startTime >= s.startTime && newSlot.startTime < s.endTime) ||
            (newSlot.endTime > s.startTime && newSlot.endTime <= s.endTime)) {
          const conflictingClass = classes.find(c => c.id === s.classId);
          return { hasConflict: true, reason: `La salle est déjà occupée de ${s.startTime} à ${s.endTime} par ${conflictingClass?.name}` };
        }
      }
    }
    
    // Check teacher conflict
    const teacherSlots = scheduleSlots.filter(s => classes.find(c => c.id === s.classId)?.teacherId === cls.teacherId);
    for (const s of teacherSlots) {
      if (s.dayOfWeek === newSlot.dayOfWeek) {
        if ((newSlot.startTime >= s.startTime && newSlot.startTime < s.endTime) ||
            (newSlot.endTime > s.startTime && newSlot.endTime <= s.endTime)) {
          const conflictingClass = classes.find(c => c.id === s.classId);
          return { hasConflict: true, reason: `L'enseignant a déjà un cours de ${s.startTime} à ${s.endTime} (${conflictingClass?.name})` };
        }
      }
    }
    
    return { hasConflict: false, reason: '' };
  };

  const getUnreadNotificationsCount = () => notifications.filter(n => !n.isRead).length;

  const getDashboardStats = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }); 
    
    return {
      activeStudents: students.filter(s => s.status === 'active').length,
      activeClasses: classes.filter(c => c.status === 'active').length,
      overduePayments: enrollments.filter(e => e.status === 'overdue').length,
      availableRooms: classrooms.filter(r => r.status === 'available').length,
      todaysClasses: scheduleSlots.filter(s => s.dayOfWeek.toLowerCase() === today.toLowerCase()).length, 
      totalRevenue: payments.reduce((sum, p) => sum + p.amount, 0),
    };
  };

  return (
    <AppContext.Provider value={{
      orgSettings,
      students, teachers, classrooms, classes, scheduleSlots, packages, enrollments,
      payments, attendances, exams, notifications, subjects, parents,
      updateOrgSettings,
      addStudent, updateStudent, archiveStudent, deleteStudent,
      addTeacher, updateTeacher, deleteTeacher,
      addClassroom, updateClassroom,
      addClassGroup, updateClassGroup, deleteClassGroup,
      addPayment, markAttendance, addEnrollment, removeEnrollment, addExam, updateExam, addScheduleSlot,
      markNotificationRead, markAllNotificationsRead,
      getStudentEnrollments, getStudentPayments, getStudentAttendance,
      getClassStudents, getTeacherClasses, getClassroomSchedule,
      detectScheduleConflict, getUnreadNotificationsCount, getDashboardStats
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
