import { 
  Subject, Classroom, Teacher, Parent, Student, ClassGroup, 
  ScheduleSlot, Package, Enrollment, Payment, Attendance, Exam, Notification 
} from '../types';

export const subjects: Subject[] = [
  { id: 'SUB-001', name: 'Mathematics', level: '3ème Année Secondaire', color: '#3B82F6' },
  { id: 'SUB-002', name: 'Physics-Chemistry', level: '3ème Année Secondaire', color: '#8B5CF6' },
  { id: 'SUB-003', name: 'Arabic Literature', level: 'Toutes Niveaux', color: '#10B981' },
  { id: 'SUB-004', name: 'French', level: '1ère Année Secondaire', color: '#F59E0B' },
  { id: 'SUB-005', name: 'Mathematics', level: 'BEM (Brevet)', color: '#EF4444' },
  { id: 'SUB-006', name: 'History-Geography', level: '2ème Année Secondaire', color: '#6366F1' },
];

export const classrooms: Classroom[] = [
  { id: 'RM-001', name: 'Salle A', capacity: 15, equipment: ['Tableau blanc', 'Projecteur'], floor: 1, status: 'available' },
  { id: 'RM-002', name: 'Salle B', capacity: 12, equipment: ['Tableau noir'], floor: 1, status: 'occupied' },
  { id: 'RM-003', name: 'Salle C', capacity: 20, equipment: ['Tableau blanc', 'Climatiseur'], floor: 2, status: 'available' },
  { id: 'RM-004', name: 'Salle Informatique', capacity: 10, equipment: ['Ordinateurs', 'Projecteur'], floor: 2, status: 'maintenance' },
];

export const teachers: Teacher[] = [
  { id: 'TCH-001', firstName: 'Karim', lastName: 'Benali', phone: '0661234567', email: 'karim.benali@eduops.dz', subjectIds: ['SUB-001', 'SUB-002'], assignedClassIds: ['CLS-001'], salary: 45000, hireDate: '2022-09-01', status: 'active', qualifications: ['Licence Mathématiques', 'CAPES'], dateOfBirth: '1985-04-12', address: 'Alger' },
  { id: 'TCH-002', firstName: 'Fatima', lastName: 'Mansouri', phone: '0771234568', email: 'fatima.mansouri@eduops.dz', subjectIds: ['SUB-003', 'SUB-004'], assignedClassIds: ['CLS-003', 'CLS-004'], salary: 40000, hireDate: '2021-03-15', status: 'active', qualifications: ['Licence Lettres Arabes'], dateOfBirth: '1990-11-22', address: 'Alger' },
  { id: 'TCH-003', firstName: 'Youcef', lastName: 'Kaddour', phone: '0551234569', email: 'youcef.kaddour@eduops.dz', subjectIds: ['SUB-005'], assignedClassIds: ['CLS-002'], salary: 38000, hireDate: '2023-01-10', status: 'active', qualifications: ['Licence Mathématiques'], dateOfBirth: '1992-06-30', address: 'Blida' },
  { id: 'TCH-004', firstName: 'Amina', lastName: 'Toumi', phone: '0662345678', email: 'amina.toumi@eduops.dz', subjectIds: ['SUB-006'], assignedClassIds: [], salary: 35000, hireDate: '2020-09-01', status: 'inactive', qualifications: ['Licence Histoire'], dateOfBirth: '1988-02-15', address: 'Alger' },
];

export const parents: Parent[] = [
  { id: 'PAR-001', firstName: 'Mohamed', lastName: 'Brahimi', phone: '0551122334', phone2: '0662233445', email: 'm.brahimi@gmail.com', occupation: 'Ingénieur', studentIds: ['STU-001', 'STU-002'] },
  { id: 'PAR-002', firstName: 'Naima', lastName: 'Cherif', phone: '0773344556', email: 'n.cherif@gmail.com', occupation: 'Enseignante', studentIds: ['STU-003'] },
  { id: 'PAR-003', firstName: 'Ali', lastName: 'Ziani', phone: '0664455667', email: 'a.ziani@yahoo.fr', occupation: 'Commerçant', studentIds: ['STU-004', 'STU-005'] },
  { id: 'PAR-004', firstName: 'Samira', lastName: 'Boudiaf', phone: '0775566778', email: 's.boudiaf@gmail.com', occupation: 'Médecin', studentIds: ['STU-006'] },
  { id: 'PAR-005', firstName: 'Omar', lastName: 'Hadj', phone: '0558899001', email: 'o.hadj@gmail.com', occupation: 'Retraité', studentIds: ['STU-007', 'STU-008'] },
];

export const students: Student[] = [
  { id: 'STU-001', firstName: 'Rayan', lastName: 'Brahimi', dateOfBirth: '2007-05-12', gender: 'male', phone: '0551122334', email: '', address: 'Alger - Bab Ezzouar', parentId: 'PAR-001', enrolledClassIds: ['CLS-001', 'CLS-004'], status: 'active', notes: '', createdAt: '2023-09-01' },
  { id: 'STU-002', firstName: 'Sara', lastName: 'Brahimi', dateOfBirth: '2009-03-20', gender: 'female', phone: '0551122334', email: '', address: 'Alger - Bab Ezzouar', parentId: 'PAR-001', enrolledClassIds: ['CLS-003'], status: 'active', notes: '', createdAt: '2023-09-01' },
  { id: 'STU-003', firstName: 'Lylia', lastName: 'Cherif', dateOfBirth: '2007-11-08', gender: 'female', phone: '0773344556', email: '', address: 'Alger - El Harrach', parentId: 'PAR-002', enrolledClassIds: ['CLS-001'], status: 'active', notes: '', createdAt: '2023-09-02' },
  { id: 'STU-004', firstName: 'Adam', lastName: 'Ziani', dateOfBirth: '2008-07-14', gender: 'male', phone: '0664455667', email: '', address: 'Blida', parentId: 'PAR-003', enrolledClassIds: ['CLS-002', 'CLS-004'], status: 'active', notes: '', createdAt: '2023-09-03' },
  { id: 'STU-005', firstName: 'Imane', lastName: 'Ziani', dateOfBirth: '2010-02-28', gender: 'female', phone: '0664455667', email: '', address: 'Blida', parentId: 'PAR-003', enrolledClassIds: ['CLS-002', 'CLS-003'], status: 'active', notes: '', createdAt: '2023-09-03' },
  { id: 'STU-006', firstName: 'Mehdi', lastName: 'Boudiaf', dateOfBirth: '2007-09-03', gender: 'male', phone: '0775566778', email: '', address: 'Alger - Kouba', parentId: 'PAR-004', enrolledClassIds: ['CLS-001'], status: 'active', notes: '', createdAt: '2023-09-05' },
  { id: 'STU-007', firstName: 'Nour', lastName: 'Hadj', dateOfBirth: '2008-04-17', gender: 'female', phone: '0558899001', email: '', address: 'Alger - Hussein Dey', parentId: 'PAR-005', enrolledClassIds: [], status: 'archived', notes: '', createdAt: '2023-09-06' },
  { id: 'STU-008', firstName: 'Amine', lastName: 'Hadj', dateOfBirth: '2006-12-25', gender: 'male', phone: '0558899001', email: '', address: 'Alger - Hussein Dey', parentId: 'PAR-005', enrolledClassIds: ['CLS-001'], status: 'active', notes: '', createdAt: '2023-09-06' },
];

export const classes: ClassGroup[] = [
  { id: 'CLS-001', name: '3AS Maths - Lun/Mer', subjectId: 'SUB-001', teacherId: 'TCH-001', classroomId: 'RM-001', studentIds: ['STU-001', 'STU-003', 'STU-006', 'STU-008'], capacity: 15, level: '3ème Secondaire', startDate: '2023-09-15', endDate: '2024-06-15', status: 'active' },
  { id: 'CLS-002', name: 'BEM Maths - Mar/Jeu', subjectId: 'SUB-005', teacherId: 'TCH-003', classroomId: 'RM-002', studentIds: ['STU-004', 'STU-005'], capacity: 12, level: 'BEM', startDate: '2023-09-15', endDate: '2024-06-15', status: 'active' },
  { id: 'CLS-003', name: 'Littérature Arabe - Mer/Sam', subjectId: 'SUB-003', teacherId: 'TCH-002', classroomId: 'RM-001', studentIds: ['STU-002', 'STU-005'], capacity: 15, level: 'Mixte', startDate: '2023-09-15', endDate: '2024-06-15', status: 'active' },
  { id: 'CLS-004', name: 'Français 1AS - Dim/Mar', subjectId: 'SUB-004', teacherId: 'TCH-002', classroomId: 'RM-003', studentIds: ['STU-001', 'STU-004'], capacity: 20, level: '1ère Secondaire', startDate: '2023-09-15', endDate: '2024-06-15', status: 'active' },
];

export const scheduleSlots: ScheduleSlot[] = [
  { id: 'SCH-001', classId: 'CLS-001', dayOfWeek: 'Monday', startTime: '08:00', endTime: '10:00', recurrence: 'weekly' },
  { id: 'SCH-002', classId: 'CLS-001', dayOfWeek: 'Wednesday', startTime: '08:00', endTime: '10:00', recurrence: 'weekly' },
  { id: 'SCH-003', classId: 'CLS-002', dayOfWeek: 'Tuesday', startTime: '10:00', endTime: '12:00', recurrence: 'weekly' },
  { id: 'SCH-004', classId: 'CLS-002', dayOfWeek: 'Thursday', startTime: '10:00', endTime: '12:00', recurrence: 'weekly' },
  { id: 'SCH-005', classId: 'CLS-003', dayOfWeek: 'Wednesday', startTime: '14:00', endTime: '16:00', recurrence: 'weekly' },
  { id: 'SCH-006', classId: 'CLS-003', dayOfWeek: 'Saturday', startTime: '09:00', endTime: '11:00', recurrence: 'weekly' },
  { id: 'SCH-007', classId: 'CLS-004', dayOfWeek: 'Sunday', startTime: '10:00', endTime: '12:00', recurrence: 'weekly' },
  { id: 'SCH-008', classId: 'CLS-004', dayOfWeek: 'Tuesday', startTime: '14:00', endTime: '16:00', recurrence: 'weekly' },
];

export const packages: Package[] = [
  { id: 'PKG-001', name: 'Mensuel', durationMonths: 1, price: 3000, subjectIds: [] },
  { id: 'PKG-002', name: 'Trimestriel', durationMonths: 3, price: 8000, subjectIds: [] },
  { id: 'PKG-003', name: 'Semestriel', durationMonths: 6, price: 15000, subjectIds: [] },
];

export const enrollments: Enrollment[] = [
  { id: 'ENR-001', studentId: 'STU-001', classId: 'CLS-001', packageId: 'PKG-002', enrolledAt: '2023-09-10', totalAmount: 8000, amountPaid: 5000, status: 'partial' },
  { id: 'ENR-002', studentId: 'STU-001', classId: 'CLS-004', packageId: 'PKG-001', enrolledAt: '2023-09-10', totalAmount: 3000, amountPaid: 3000, status: 'paid' },
  { id: 'ENR-003', studentId: 'STU-003', classId: 'CLS-001', packageId: 'PKG-002', enrolledAt: '2023-09-11', totalAmount: 8000, amountPaid: 0, status: 'overdue' },
  { id: 'ENR-004', studentId: 'STU-006', classId: 'CLS-001', packageId: 'PKG-003', enrolledAt: '2023-09-12', totalAmount: 15000, amountPaid: 15000, status: 'paid' },
  { id: 'ENR-005', studentId: 'STU-008', classId: 'CLS-001', packageId: 'PKG-002', enrolledAt: '2023-09-13', totalAmount: 8000, amountPaid: 4000, status: 'partial' },
  { id: 'ENR-006', studentId: 'STU-004', classId: 'CLS-002', packageId: 'PKG-001', enrolledAt: '2023-09-14', totalAmount: 3000, amountPaid: 3000, status: 'paid' },
  { id: 'ENR-007', studentId: 'STU-004', classId: 'CLS-004', packageId: 'PKG-001', enrolledAt: '2023-09-14', totalAmount: 3000, amountPaid: 1500, status: 'partial' },
  { id: 'ENR-008', studentId: 'STU-005', classId: 'CLS-002', packageId: 'PKG-002', enrolledAt: '2023-09-15', totalAmount: 8000, amountPaid: 0, status: 'pending' },
  { id: 'ENR-009', studentId: 'STU-005', classId: 'CLS-003', packageId: 'PKG-001', enrolledAt: '2023-09-15', totalAmount: 3000, amountPaid: 3000, status: 'paid' },
  { id: 'ENR-010', studentId: 'STU-002', classId: 'CLS-003', packageId: 'PKG-001', enrolledAt: '2023-09-16', totalAmount: 3000, amountPaid: 2000, status: 'partial' },
];

export const payments: Payment[] = [
  { id: 'PAY-001', studentId: 'STU-001', enrollmentId: 'ENR-001', classId: 'CLS-001', amount: 5000, date: '2023-09-10', method: 'cash', note: 'Avance trimestrielle', receiptNumber: 'REC-2309-001' },
  { id: 'PAY-002', studentId: 'STU-001', enrollmentId: 'ENR-002', classId: 'CLS-004', amount: 3000, date: '2023-09-10', method: 'cash', note: 'Mois de septembre', receiptNumber: 'REC-2309-002' },
  { id: 'PAY-003', studentId: 'STU-006', enrollmentId: 'ENR-004', classId: 'CLS-001', amount: 15000, date: '2023-09-12', method: 'transfer', note: 'Semestre complet', receiptNumber: 'REC-2309-003' },
  { id: 'PAY-004', studentId: 'STU-008', enrollmentId: 'ENR-005', classId: 'CLS-001', amount: 4000, date: '2023-09-13', method: 'cash', note: 'Avance', receiptNumber: 'REC-2309-004' },
  { id: 'PAY-005', studentId: 'STU-004', enrollmentId: 'ENR-006', classId: 'CLS-002', amount: 3000, date: '2023-09-14', method: 'cash', note: 'Septembre', receiptNumber: 'REC-2309-005' },
  { id: 'PAY-006', studentId: 'STU-004', enrollmentId: 'ENR-007', classId: 'CLS-004', amount: 1500, date: '2023-09-14', method: 'cash', note: 'Avance', receiptNumber: 'REC-2309-006' },
  { id: 'PAY-007', studentId: 'STU-005', enrollmentId: 'ENR-009', classId: 'CLS-003', amount: 3000, date: '2023-09-15', method: 'cash', note: 'Septembre', receiptNumber: 'REC-2309-007' },
  { id: 'PAY-008', studentId: 'STU-002', enrollmentId: 'ENR-010', classId: 'CLS-003', amount: 2000, date: '2023-09-16', method: 'cash', note: 'Avance', receiptNumber: 'REC-2309-008' },
];

export const attendances: Attendance[] = Array.from({ length: 30 }).map((_, i) => ({
  id: `ATT-00${i + 1}`,
  studentId: students[i % students.length].id,
  classId: 'CLS-001', // simplistic assignment for mock
  scheduleSlotId: 'SCH-001',
  date: `2023-10-${(i % 30 + 1).toString().padStart(2, '0')}`,
  status: i % 7 === 0 ? 'absent' : (i % 11 === 0 ? 'late' : 'present'),
  note: ''
}));

export const exams: Exam[] = [
  { id: 'EXM-001', classId: 'CLS-001', title: 'Contrôle N°1 - Mathématiques', date: '2023-11-15', duration: 90, maxScore: 20, results: [] },
  { id: 'EXM-002', classId: 'CLS-003', title: 'Devoir Maison - Arabe', date: '2023-10-25', duration: 60, maxScore: 20, results: [
    { studentId: 'STU-002', score: 16 },
    { studentId: 'STU-005', score: 14 }
  ] },
];

export const notifications: Notification[] = [
  { id: 'NOT-001', type: 'payment_overdue', title: 'Paiement en retard', body: 'Lylia Cherif (STU-003) doit 8000 DZD pour 3AS Maths - Lun/Mer.', entityType: 'student', entityId: 'STU-003', isRead: false, createdAt: '2023-10-28', priority: 'high' },
  { id: 'NOT-002', type: 'general', title: 'Paiement partiel', body: 'Rayan Brahimi doit 3000 DZD restant pour 3AS Maths - Lun/Mer.', entityType: 'student', entityId: 'STU-001', isRead: false, createdAt: '2023-10-28', priority: 'medium' },
  { id: 'NOT-003', type: 'exam_upcoming', title: 'Examen à venir', body: 'Contrôle N°1 dans 2 semaines pour la classe 3AS Maths.', entityType: 'exam', entityId: 'EXM-001', isRead: false, createdAt: '2023-10-30', priority: 'medium' },
  { id: 'NOT-004', type: 'package_expiry', title: 'Expiration d\'abonnement', body: 'Le forfait mensuel de Adam Ziani expire dans 5 jours.', entityType: 'student', entityId: 'STU-004', isRead: false, createdAt: '2023-10-31', priority: 'high' },
  { id: 'NOT-005', type: 'general', title: 'Absences fréquentes', body: 'Lylia Cherif a un taux de présence inférieur à 60% dans 3AS Maths.', entityType: 'student', entityId: 'STU-003', isRead: false, createdAt: '2023-10-25', priority: 'medium' },
  { id: 'NOT-006', type: 'birthday', title: 'Anniversaire enseignant', body: 'L\'anniversaire de Karim Benali approche.', entityType: 'teacher', entityId: 'TCH-001', isRead: true, createdAt: '2023-10-01', priority: 'low' },
  { id: 'NOT-007', type: 'birthday', title: 'Anniversaire étudiant', body: 'Amine Hadj aura son anniversaire le 25 Décembre.', entityType: 'student', entityId: 'STU-008', isRead: true, createdAt: '2023-10-20', priority: 'low' },
  { id: 'NOT-008', type: 'capacity', title: 'Classe presque complète', body: 'La classe 3AS Maths (Lun/Mer) est à 4/15 étudiants.', entityType: 'class', entityId: 'CLS-001', isRead: true, createdAt: '2023-09-15', priority: 'low' },
];