import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { useParams, Link, useLocation } from "@/lib/wouter-compat";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EntityLink } from "@/components/shared/EntityLink";
import { 
  Users, BookOpen, Clock, FileText, ArrowLeft, Trash2, Printer, Calendar,
  User
} from "lucide-react";
import { DeleteConfirmModal } from "@/components/modals/DeleteConfirmModal";
import { useToast } from "@/hooks/use-toast";
import { EnrollStudentModal } from "@/components/modals/EnrollStudentModal";
import { AttendanceModal } from "@/components/modals/AttendanceModal";
import { AddExamModal } from "@/components/modals/AddExamModal";
import { EnterResultsModal } from "@/components/modals/EnterResultsModal";

export default function ClassDetail() {
  const { id } = useParams();
  const [_, setLocation] = useLocation();
  const { classes, subjects, teachers, classrooms, scheduleSlots, students, enrollments, attendances, exams, deleteClassGroup, removeEnrollment, orgSettings, parents } = useApp();
  const { toast } = useToast();
  
  const [activeTab, setActiveTab] = useState<"overview" | "students" | "attendances" | "exams">("overview");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showAddExamModal, setShowAddExamModal] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [selectedExamId, setSelectedExamId] = useState("");

  const cls = classes.find(c => c.id === id);
  if (!cls) return <Shell><div className="p-8">Classe non trouvée</div></Shell>;

  const subject = subjects.find(s => s.id === cls.subjectId);
  const teacher = teachers.find(t => t.id === cls.teacherId);
  const room = classrooms.find(r => r.id === cls.classroomId);
  const slots = scheduleSlots.filter(s => s.classId === cls.id);
  const enrolledStudents = students.filter(s => cls.studentIds.includes(s.id));
  const classExams = exams.filter(e => e.classId === cls.id);
  const classAttendances = attendances.filter(a => a.classId === cls.id);

  const occupancyRate = (cls.studentIds.length / cls.capacity) * 100;

  const handleDelete = () => {
    deleteClassGroup(cls.id);
    toast({ title: "Classe supprimée" });
    setLocation("/classes");
  };

  const handleRemoveStudent = (studentId: string) => {
    if (confirm("Retirer l'étudiant de cette classe ?")) {
      const enr = enrollments.find(e => e.studentId === studentId && e.classId === cls.id);
      if (enr) {
        removeEnrollment(enr.id);
        toast({ title: "Étudiant retiré" });
      }
    }
  };

  const dayMap: Record<string, string> = {
    Sunday: 'Dimanche', Monday: 'Lundi', Tuesday: 'Mardi',
    Wednesday: 'Mercredi', Thursday: 'Jeudi', Friday: 'Vendredi', Saturday: 'Samedi',
  };

  const formatDZD = (n: number) =>
    new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(n);

  return (
    <Shell>
      {/* ══════════════════ PRINT LAYOUT ══════════════════ */}
      <div className="print-only" style={{ fontFamily: 'Arial, sans-serif', fontSize: '11pt', color: '#111', lineHeight: 1.4 }}>

        {/* Letterhead */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2pt solid #1e293b', paddingBottom: '10px', marginBottom: '14px' }}>
          <div>
            <div style={{ fontSize: '17pt', fontWeight: 'bold', color: '#1e293b' }}>{orgSettings.name}</div>
            <div style={{ fontSize: '9pt', color: '#64748b', marginTop: '2px' }}>Établissement privé de soutien scolaire</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '13pt', fontWeight: 'bold', color: '#1e293b', letterSpacing: '0.5px' }}>FICHE DE CLASSE</div>
            <div style={{ fontSize: '9pt', color: '#64748b', marginTop: '2px' }}>Imprimé le {new Date().toLocaleDateString('fr-FR')}</div>
          </div>
        </div>

        {/* Class info */}
        <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ backgroundColor: '#1e293b', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold' }}>
            INFORMATIONS CLASSE
          </div>
          <div style={{ padding: '8px 10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 24px', fontSize: '10pt' }}>
            <div><span style={{ color: '#64748b' }}>Nom : </span><strong>{cls.name}</strong></div>
            <div><span style={{ color: '#64748b' }}>Statut : </span><strong style={{ textTransform: 'capitalize' }}>{cls.status}</strong></div>
            <div><span style={{ color: '#64748b' }}>Matière : </span><strong>{subject?.name || '—'}</strong></div>
            <div><span style={{ color: '#64748b' }}>Niveau : </span><strong>{cls.level}</strong></div>
            <div><span style={{ color: '#64748b' }}>Enseignant : </span><strong>{teacher ? `${teacher.firstName} ${teacher.lastName}` : '—'}</strong></div>
            <div><span style={{ color: '#64748b' }}>Salle : </span><strong>{room?.name || '—'}</strong></div>
            <div><span style={{ color: '#64748b' }}>Capacité : </span><strong>{cls.capacity} places</strong></div>
            <div><span style={{ color: '#64748b' }}>Inscrits : </span><strong>{cls.studentIds.length} étudiants ({Math.round(occupancyRate)}%)</strong></div>
            {cls.startDate && <div><span style={{ color: '#64748b' }}>Début : </span><strong>{new Date(cls.startDate).toLocaleDateString('fr-FR')}</strong></div>}
            {cls.endDate && <div><span style={{ color: '#64748b' }}>Fin : </span><strong>{new Date(cls.endDate).toLocaleDateString('fr-FR')}</strong></div>}
            {slots.length > 0 && (
              <div style={{ gridColumn: 'span 2' }}>
                <span style={{ color: '#64748b' }}>Horaires : </span>
                <strong>{slots.map(s => `${dayMap[s.dayOfWeek]} ${s.startTime}–${s.endTime}`).join(' | ')}</strong>
              </div>
            )}
          </div>
        </div>

        {/* Student list — the key section */}
        <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ backgroundColor: '#475569', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold' }}>
            LISTE DES ÉTUDIANTS INSCRITS ({enrolledStudents.length})
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9pt' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1pt solid #e2e8f0' }}>
                <th style={{ padding: '5px 8px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>N°</th>
                <th style={{ padding: '5px 8px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Nom complet</th>
                <th style={{ padding: '5px 8px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Contact parent</th>
                <th style={{ padding: '5px 8px', textAlign: 'right', color: '#475569', fontWeight: '600' }}>Montant total</th>
                <th style={{ padding: '5px 8px', textAlign: 'right', color: '#475569', fontWeight: '600' }}>Payé</th>
                <th style={{ padding: '5px 8px', textAlign: 'right', color: '#475569', fontWeight: '600' }}>Restant</th>
                <th style={{ padding: '5px 8px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Présences</th>
              </tr>
            </thead>
            <tbody>
              {enrolledStudents.map((stu, i) => {
                const enr = enrollments.find(e => e.studentId === stu.id && e.classId === cls.id);
                const stuParent = parents.find(p => p.id === stu.parentId);
                const stuAttendances = classAttendances.filter(a => a.studentId === stu.id);
                const presentCount = stuAttendances.filter(a => a.status === 'present').length;
                const attendanceRate = stuAttendances.length > 0 ? Math.round((presentCount / stuAttendances.length) * 100) : null;
                return (
                  <tr key={stu.id} style={{ borderBottom: '0.5pt solid #f1f5f9', backgroundColor: i % 2 === 0 ? 'white' : '#fafafa' }}>
                    <td style={{ padding: '4px 8px', color: '#94a3b8', fontSize: '8.5pt' }}>{i + 1}</td>
                    <td style={{ padding: '4px 8px', fontWeight: '500' }}>{stu.firstName} {stu.lastName}</td>
                    <td style={{ padding: '4px 8px', color: '#475569' }}>{stuParent?.phone || stu.phone || '—'}</td>
                    <td style={{ padding: '4px 8px', textAlign: 'right' }}>{enr ? formatDZD(enr.totalAmount) : '—'}</td>
                    <td style={{ padding: '4px 8px', textAlign: 'right', color: '#16a34a' }}>{enr ? formatDZD(enr.amountPaid) : '—'}</td>
                    <td style={{ padding: '4px 8px', textAlign: 'right', color: enr && enr.amountPaid < enr.totalAmount ? '#dc2626' : '#16a34a' }}>
                      {enr ? formatDZD(enr.totalAmount - enr.amountPaid) : '—'}
                    </td>
                    <td style={{ padding: '4px 8px', textAlign: 'center', fontSize: '8.5pt' }}>
                      {attendanceRate !== null ? `${attendanceRate}% (${presentCount}/${stuAttendances.length})` : '—'}
                    </td>
                  </tr>
                );
              })}
              {enrolledStudents.length === 0 && (
                <tr><td colSpan={7} style={{ padding: '10px', textAlign: 'center', color: '#94a3b8', fontStyle: 'italic' }}>Aucun étudiant inscrit</td></tr>
              )}
            </tbody>
            {enrolledStudents.length > 0 && (() => {
              const totalDue = enrollments.filter(e => e.classId === cls.id).reduce((s, e) => s + e.totalAmount, 0);
              const totalPaid = enrollments.filter(e => e.classId === cls.id).reduce((s, e) => s + e.amountPaid, 0);
              return (
                <tfoot>
                  <tr style={{ backgroundColor: '#f1f5f9', fontWeight: '600', borderTop: '1pt solid #cbd5e1' }}>
                    <td colSpan={3} style={{ padding: '5px 8px' }}>Total ({enrolledStudents.length} étudiants)</td>
                    <td style={{ padding: '5px 8px', textAlign: 'right' }}>{formatDZD(totalDue)}</td>
                    <td style={{ padding: '5px 8px', textAlign: 'right', color: '#16a34a' }}>{formatDZD(totalPaid)}</td>
                    <td style={{ padding: '5px 8px', textAlign: 'right', color: '#dc2626' }}>{formatDZD(totalDue - totalPaid)}</td>
                    <td></td>
                  </tr>
                </tfoot>
              );
            })()}
          </table>
        </div>

        {/* Exams */}
        {classExams.length > 0 && (
          <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
            <div style={{ backgroundColor: '#475569', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold' }}>
              EXAMENS ({classExams.length})
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9.5pt' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1pt solid #e2e8f0' }}>
                  <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Titre</th>
                  <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Date</th>
                  <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Note max</th>
                  <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Résultats saisis</th>
                </tr>
              </thead>
              <tbody>
                {classExams.map((exam, i) => (
                  <tr key={exam.id} style={{ borderBottom: '0.5pt solid #f1f5f9', backgroundColor: i % 2 === 0 ? 'white' : '#fafafa' }}>
                    <td style={{ padding: '5px 10px', fontWeight: '500' }}>{exam.title}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'center' }}>{new Date(exam.date).toLocaleDateString('fr-FR')}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'center' }}>{exam.maxScore}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'center' }}>{exam.results.length} / {enrolledStudents.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        <div style={{ borderTop: '1pt solid #cbd5e1', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', fontSize: '9pt', color: '#64748b' }}>
          <div>Document généré par {orgSettings.name}</div>
          <div style={{ textAlign: 'center', borderTop: '1pt solid #1e293b', paddingTop: '4px', width: '160px' }}>Cachet &amp; Signature</div>
        </div>
      </div>
      {/* ══════════════════════════════════════════════════ */}

      <div className="py-6 space-y-6 max-w-6xl mx-auto screen-only">
        {/* Breadcrumb & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
          <div className="flex items-center text-sm text-slate-500">
            <Link href="/classes" className="hover:text-slate-900 flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Classes
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900 font-medium">{cls.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => window.print()} className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 flex items-center shadow-sm">
              <Printer className="w-4 h-4 mr-1.5" /> Imprimer
            </button>
            <button onClick={() => setShowDeleteConfirm(true)} className="px-3 py-1.5 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md hover:bg-red-100 flex items-center">
              <Trash2 className="w-4 h-4 mr-1.5" /> Supprimer
            </button>
          </div>
        </div>

        {/* Header Card */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="w-20 h-20 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-white shrink-0" style={{ backgroundColor: subject?.color || '#3b82f6' }}>
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-slate-900">{cls.name}</h1>
                <StatusBadge status={cls.status} />
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 mt-3">
              <div className="flex items-center font-medium"><span className="w-2 h-2 rounded-full mr-2" style={{backgroundColor: subject?.color}}></span> {subject?.name} ({cls.level})</div>
              <div className="flex items-center"><User className="w-4 h-4 mr-1.5 text-slate-400" /> <EntityLink type="teacher" id={teacher?.id||''} name={`${teacher?.firstName} ${teacher?.lastName}`} /></div>
              <div className="flex items-center"><BookOpen className="w-4 h-4 mr-1.5 text-slate-400" /> Salle: {room?.name}</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar no-print">
          {(["overview", "students", "attendances", "exams"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                activeTab === tab 
                  ? "border-blue-600 text-blue-600" 
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center capitalize">
                {tab === "overview" && <BookOpen className="w-4 h-4 mr-2" />}
                {tab === "students" && <Users className="w-4 h-4 mr-2" />}
                {tab === "attendances" && <Clock className="w-4 h-4 mr-2" />}
                {tab === "exams" && <FileText className="w-4 h-4 mr-2" />}
                {tab === "overview" ? "Vue d'ensemble" : tab === "students" ? "Étudiants" : tab === "attendances" ? "Présences" : "Examens"}
                {tab === "students" && <span className="ml-2 bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-xs">{enrolledStudents.length}</span>}
              </div>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm min-h-[400px]">
          
          {/* TAB: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Horaires</h3>
                  {slots.length > 0 ? (
                    <div className="space-y-2">
                      {slots.map(s => {
                        const dayMap: Record<string, string> = {
                          'Sunday': 'Dimanche', 'Monday': 'Lundi', 'Tuesday': 'Mardi', 
                          'Wednesday': 'Mercredi', 'Thursday': 'Jeudi', 'Friday': 'Vendredi', 'Saturday': 'Samedi'
                        };
                        return (
                          <div key={s.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-md border border-slate-100">
                            <span className="font-medium text-slate-900">{dayMap[s.dayOfWeek]}</span>
                            <span className="font-mono text-slate-600">{s.startTime} - {s.endTime}</span>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-slate-500 text-sm">Aucun horaire défini.</p>
                  )}
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Période</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-500">Date de début</p>
                      <p className="font-medium text-slate-900">{new Date(cls.startDate).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Date de fin</p>
                      <p className="font-medium text-slate-900">{new Date(cls.endDate).toLocaleDateString('fr-FR')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Occupation</h3>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-2xl font-bold text-slate-900">{enrolledStudents.length} <span className="text-sm font-normal text-slate-500">/ {cls.capacity} étudiants</span></span>
                      <span className="text-sm font-medium text-slate-700">{Math.round(occupancyRate)}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className={`h-2 rounded-full ${occupancyRate >= 100 ? 'bg-red-500' : occupancyRate >= 80 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${Math.min(100, occupancyRate)}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: STUDENTS */}
          {activeTab === "students" && (
            <div className="p-0">
              <div className="p-4 border-b border-slate-200 bg-slate-50 rounded-t-xl flex justify-between items-center no-print">
                <h3 className="font-semibold text-slate-900">Liste des étudiants</h3>
                <button onClick={() => setShowEnrollModal(true)} className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 flex items-center">
                  <Users className="w-4 h-4 mr-2" /> Inscrire
                </button>
              </div>
              {enrolledStudents.length > 0 ? (
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">Nom de l'étudiant</th>
                      <th className="px-6 py-3 font-medium">Contact</th>
                      <th className="px-6 py-3 font-medium">Statut Paiement</th>
                      <th className="px-6 py-3 font-medium text-right no-print">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enrolledStudents.map(student => {
                      const enr = enrollments.find(e => e.studentId === student.id && e.classId === cls.id);
                      return (
                        <tr key={student.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 font-medium">
                            <EntityLink type="student" id={student.id} name={`${student.firstName} ${student.lastName}`} />
                          </td>
                          <td className="px-6 py-4 text-slate-600">{student.phone || student.email || '-'}</td>
                          <td className="px-6 py-4">
                            {enr ? <StatusBadge status={enr.status} /> : <span className="text-slate-400">-</span>}
                          </td>
                          <td className="px-6 py-4 text-right no-print">
                            <button onClick={() => handleRemoveStudent(student.id)} className="text-red-600 hover:text-red-800 text-xs font-medium">Retirer</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-slate-500">Aucun étudiant inscrit dans cette classe.</div>
              )}
            </div>
          )}

          {/* TAB: ATTENDANCES */}
          {activeTab === "attendances" && (
            <div className="p-0">
               <div className="p-4 border-b border-slate-200 bg-slate-50 rounded-t-xl flex justify-between items-center no-print">
                <h3 className="font-semibold text-slate-900">Registre d'appels</h3>
                <button onClick={() => setShowAttendanceModal(true)} className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 flex items-center">
                  <Clock className="w-4 h-4 mr-2" /> Faire l'appel
                </button>
              </div>
              
              <div className="p-4 border-b border-slate-100">
                 {/* Group by date in real app, simplified for MVP */}
                 <p className="text-sm text-slate-500">Historique récent ({classAttendances.length} enregistrements)</p>
              </div>

              {classAttendances.length > 0 ? (
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">Date</th>
                      <th className="px-6 py-3 font-medium">Étudiant</th>
                      <th className="px-6 py-3 font-medium">Statut</th>
                      <th className="px-6 py-3 font-medium">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {classAttendances.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 50).map(att => {
                      const student = students.find(s => s.id === att.studentId);
                      return (
                        <tr key={att.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 font-medium text-slate-900">{new Date(att.date).toLocaleDateString('fr-FR')}</td>
                          <td className="px-6 py-4"><EntityLink type="student" id={att.studentId} name={`${student?.firstName} ${student?.lastName}`} /></td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              att.status === 'present' ? 'bg-green-100 text-green-800' :
                              att.status === 'absent' ? 'bg-red-100 text-red-800' :
                              att.status === 'late' ? 'bg-amber-100 text-amber-800' :
                              'bg-slate-100 text-slate-800'
                            }`}>
                              {att.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-500 text-xs">{att.note || '-'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-slate-500">Aucun appel enregistré pour cette classe.</div>
              )}
            </div>
          )}

          {/* TAB: EXAMS */}
          {activeTab === "exams" && (
            <div className="p-0">
               <div className="p-4 border-b border-slate-200 bg-slate-50 rounded-t-xl flex justify-between items-center no-print">
                <h3 className="font-semibold text-slate-900">Examens</h3>
                <button onClick={() => setShowAddExamModal(true)} className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 flex items-center">
                  <FileText className="w-4 h-4 mr-2" /> Créer examen
                </button>
              </div>
              {classExams.length > 0 ? (
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">Titre</th>
                      <th className="px-6 py-3 font-medium">Date</th>
                      <th className="px-6 py-3 font-medium">Durée / Max</th>
                      <th className="px-6 py-3 font-medium">Résultats saisis</th>
                      <th className="px-6 py-3 font-medium text-right no-print">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {classExams.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(exam => {
                      return (
                        <tr key={exam.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 font-medium text-slate-900">{exam.title}</td>
                          <td className="px-6 py-4">{new Date(exam.date).toLocaleDateString('fr-FR')}</td>
                          <td className="px-6 py-4 text-slate-600">{exam.duration} min / {exam.maxScore} pts</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${exam.results.length === enrolledStudents.length && enrolledStudents.length > 0 ? 'bg-green-100 text-green-800' : exam.results.length > 0 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>
                              {exam.results.length} / {enrolledStudents.length}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right no-print">
                            <button onClick={() => { setSelectedExamId(exam.id); setShowResultsModal(true); }} className="text-blue-600 hover:text-blue-800 text-xs font-medium bg-blue-50 px-2 py-1 rounded">
                              Saisir notes
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-slate-500">Aucun examen planifié.</div>
              )}
            </div>
          )}

        </div>
      </div>
      
      <DeleteConfirmModal 
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title="Supprimer la classe"
        description="Êtes-vous sûr de vouloir supprimer cette classe ? Cette action supprimera les inscriptions, les horaires et l'historique d'appels associés."
        onConfirm={handleDelete}
      />
      
      <EnrollStudentModal 
        open={showEnrollModal}
        onOpenChange={setShowEnrollModal}
        classId={cls.id}
      />
      
      <AttendanceModal
        open={showAttendanceModal}
        onOpenChange={setShowAttendanceModal}
        classId={cls.id}
      />
      
      <AddExamModal
        open={showAddExamModal}
        onOpenChange={setShowAddExamModal}
        preselectedClassId={cls.id}
      />
      
      {selectedExamId && (
        <EnterResultsModal
          open={showResultsModal}
          onOpenChange={setShowResultsModal}
          examId={selectedExamId}
        />
      )}
    </Shell>
  );
}
