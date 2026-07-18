export type Priority = 'Critical' | 'High' | 'Medium' | 'Low';
export type Status = 'active' | 'inactive' | 'archived';
export type PaymentStatus = 'paid' | 'partial' | 'pending' | 'overdue';
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';
export type DayOfWeek = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';

export interface OrgSettings {
  name: string;
  shortName: string;
  primaryColor: string;
  logoUrl: string | null;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  phone: string;
  email: string;
  address: string;
  parentId: string;
  enrolledClassIds: string[];
  status: Status;
  notes: string;
  createdAt: string;
}

export interface Parent {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  phone2?: string;
  email: string;
  occupation: string;
  studentIds: string[];
}

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  subjectIds: string[];
  assignedClassIds: string[];
  salary: number;
  hireDate: string;
  status: Status;
  qualifications: string[];
  dateOfBirth: string;
  address: string;
}

export interface Subject {
  id: string;
  name: string;
  level: string;
  color: string;
}

export interface Classroom {
  id: string;
  name: string;
  capacity: number;
  equipment: string[];
  status: 'available' | 'occupied' | 'maintenance';
  floor: number;
}

export interface ClassGroup {
  id: string;
  name: string;
  subjectId: string;
  teacherId: string;
  classroomId: string;
  studentIds: string[];
  capacity: number;
  level: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'finished' | 'upcoming';
}

export type ScheduleVariant = 'normal' | 'ramadan' | 'vacances';

export interface ScheduleSlot {
  id: string;
  classId: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  recurrence: 'weekly';
  variant?: ScheduleVariant;
  dateStart?: string; // ISO date, optional override window
  dateEnd?: string;
}

export interface Package {
  id: string;
  name: string;
  durationMonths: number;
  price: number;
  subjectIds: string[];
}

export interface Enrollment {
  id: string;
  studentId: string;
  classId: string;
  packageId: string;
  enrolledAt: string;
  totalAmount: number;
  amountPaid: number;
  status: PaymentStatus;
}

export interface Payment {
  id: string;
  studentId: string;
  enrollmentId: string;
  classId: string;
  amount: number;
  date: string;
  method: 'cash' | 'transfer';
  note: string;
  receiptNumber: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  scheduleSlotId: string;
  date: string;
  status: AttendanceStatus;
  note: string;
}

export interface Exam {
  id: string;
  classId: string;
  title: string;
  date: string;
  duration: number;
  maxScore: number;
  results: { studentId: string; score: number }[];
}

export interface Notification {
  id: string;
  type: 'payment_overdue' | 'exam_upcoming' | 'conflict' | 'birthday' | 'capacity' | 'package_expiry' | 'general';
  title: string;
  body: string;
  entityType: 'student' | 'teacher' | 'class' | 'payment' | 'exam' | 'classroom';
  entityId: string;
  isRead: boolean;
  createdAt: string;
  priority: 'high' | 'medium' | 'low';
}
