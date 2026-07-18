export type Priority = 'Critical' | 'High' | 'Medium' | 'Low';
export type Impact = 'High' | 'Medium' | 'Low';
export type Status = 'Validated' | 'Not Validated' | 'In Progress';

export interface Problem {
  id: string;
  title: string;
  description: string;
  impact: Impact;
  priority: Priority;
  currentProcess: string;
  potentialModule: string;
  status: Status;
}

export const problems: Problem[] = [
  {
    id: "p1",
    title: "Student Registration",
    description: "Manual intake forms. No centralized student records. Duplicate entries. Missing information.",
    impact: "High",
    priority: "Critical",
    currentProcess: "Paper forms + Excel",
    potentialModule: "Student Management",
    status: "Not Validated"
  },
  {
    id: "p2",
    title: "Student Payments",
    description: "Parents forget payments. Manual payment tracking. No payment history. Late payments.",
    impact: "High",
    priority: "Critical",
    currentProcess: "Paper + Excel + WhatsApp",
    potentialModule: "Payment Management",
    status: "Not Validated"
  },
  {
    id: "p3",
    title: "Attendance",
    description: "Paper-based attendance. No absence alerts. No trend tracking.",
    impact: "High",
    priority: "High",
    currentProcess: "Paper registers",
    potentialModule: "Attendance Tracking",
    status: "Not Validated"
  },
  {
    id: "p4",
    title: "Scheduling",
    description: "Manual timetable creation. Conflicts between teachers and rooms. Hard to reschedule.",
    impact: "High",
    priority: "Critical",
    currentProcess: "Paper + WhatsApp + Excel",
    potentialModule: "Schedule Management",
    status: "Not Validated"
  },
  {
    id: "p5",
    title: "Teacher Management",
    description: "No teacher profiles. Qualifications not tracked. Availability management is manual.",
    impact: "Medium",
    priority: "High",
    currentProcess: "Paper records",
    potentialModule: "HR / Teacher Portal",
    status: "Not Validated"
  },
  {
    id: "p6",
    title: "Parent Communication",
    description: "No systematic communication channel. Important updates lost in group chats.",
    impact: "High",
    priority: "High",
    currentProcess: "WhatsApp groups",
    potentialModule: "Communication Module",
    status: "Not Validated"
  },
  {
    id: "p7",
    title: "Homework",
    description: "No central system for assigning or tracking homework. Parents unaware of assignments.",
    impact: "Medium",
    priority: "Medium",
    currentProcess: "Verbal + WhatsApp",
    potentialModule: "Homework Management",
    status: "Not Validated"
  },
  {
    id: "p8",
    title: "Exams",
    description: "Manual exam scheduling. No grade entry system. Results shared informally.",
    impact: "High",
    priority: "High",
    currentProcess: "Paper + WhatsApp",
    potentialModule: "Exam Management",
    status: "Not Validated"
  },
  {
    id: "p9",
    title: "Student Progress",
    description: "No longitudinal tracking. Teachers can't compare current performance to past.",
    impact: "High",
    priority: "High",
    currentProcess: "Paper report cards",
    potentialModule: "Progress Tracking",
    status: "Not Validated"
  },
  {
    id: "p10",
    title: "Course Packages",
    description: "No structured course catalog. Enrollment is manual and disorganized.",
    impact: "Medium",
    priority: "Medium",
    currentProcess: "Verbal agreements",
    potentialModule: "Course Catalog",
    status: "Not Validated"
  },
  {
    id: "p11",
    title: "Certificates",
    description: "Certificates issued manually. No template system. Inconsistent formatting.",
    impact: "Low",
    priority: "Low",
    currentProcess: "Word + manual printing",
    potentialModule: "Certificate Generator",
    status: "Not Validated"
  },
  {
    id: "p12",
    title: "Teacher Payroll",
    description: "Manual salary calculations. No payslips. Payment delays common.",
    impact: "High",
    priority: "Critical",
    currentProcess: "Cash + manual Excel",
    potentialModule: "Payroll Management",
    status: "Not Validated"
  },
  {
    id: "p13",
    title: "Financial Management",
    description: "No income/expense tracking. No financial reports. Cash-only operations.",
    impact: "High",
    priority: "Critical",
    currentProcess: "Paper ledger",
    potentialModule: "Finance Dashboard",
    status: "Not Validated"
  },
  {
    id: "p14",
    title: "Document Management",
    description: "Physical files for every student. Documents lost or inaccessible. No digital archive.",
    impact: "Medium",
    priority: "Medium",
    currentProcess: "Physical binders",
    potentialModule: "Document Storage",
    status: "Not Validated"
  },
  {
    id: "p15",
    title: "WhatsApp Dependency",
    description: "Entire operation runs through WhatsApp. No audit trail. No formality.",
    impact: "High",
    priority: "High",
    currentProcess: "WhatsApp only",
    potentialModule: "Integrated Messaging",
    status: "Not Validated"
  },
  {
    id: "p16",
    title: "Reporting",
    description: "No automated reports. Directors have no visibility into operations without manual compilation.",
    impact: "High",
    priority: "High",
    currentProcess: "Manual Excel compilation",
    potentialModule: "Analytics & Reports",
    status: "Not Validated"
  }
];
