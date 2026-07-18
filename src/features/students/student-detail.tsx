import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { useParams, Link, useLocation } from "@/lib/wouter-compat";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EntityLink } from "@/components/shared/EntityLink";
import { 
  User, Phone, Mail, MapPin, Calendar, CreditCard, 
  BookOpen, CheckSquare, FileText, ArrowLeft, Trash2, Archive, Printer, Pencil
} from "lucide-react";
import { DeleteConfirmModal } from "@/components/modals/DeleteConfirmModal";
import { useToast } from "@/hooks/use-toast";
import { PaymentModal } from "@/components/modals/PaymentModal";
import { EnrollStudentModal } from "@/components/modals/EnrollStudentModal";
import { AddStudentModal } from "@/components/modals/AddStudentModal";

export default function StudentDetail() {
  const { id } = useParams();
  const [_, setLocation] = useLocation();
  const { students, parents, enrollments, payments, attendances, classes, subjects, exams, archiveStudent, deleteStudent, removeEnrollment, orgSettings } = useApp();
  const { toast } = useToast();
  
  const [activeTab, setActiveTab] = useState<"profil" | "classes" | "paiements" | "presences" | "examens">("profil");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [enrollClassId, setEnrollClassId] = useState("");

  const student = students.find(s => s.id === id);
  if (!student) return <Shell><div className="p-8">Étudiant non trouvé</div></Shell>;

  const parent = parents.find(p => p.id === student.parentId);
  const studentEnrollments = enrollments.filter(e => e.studentId === id);
  const studentPayments = payments.filter(p => p.studentId === id);
  const studentAttendances = attendances.filter(a => a.studentId === id);
  
  // Calculate age
  const age = new Date().getFullYear() - new Date(student.dateOfBirth).getFullYear();

  // Format currency
  const formatDZD = (amount: number) => {
    return new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(amount);
  };

  const handleArchive = () => {
    if (confirm("Archiver cet étudiant ? Il n'apparaîtra plus dans les listes actives mais ses données seront conservées.")) {
      archiveStudent(student.id);
      toast({ title: "Étudiant archivé" });
      setLocation("/students");
    }
  };

  const handleDelete = () => {
    deleteStudent(student.id);
    toast({ title: "Étudiant supprimé" });
    setLocation("/students");
  };

  const handleRemoveEnrollment = (enrollmentId: string) => {
    if (confirm("Retirer l'étudiant de cette classe ?")) {
      removeEnrollment(enrollmentId);
      toast({ title: "Inscription retirée" });
    }
  };

  const dayMap: Record<string, string> = {
    Sunday: 'Dimanche', Monday: 'Lundi', Tuesday: 'Mardi',
    Wednesday: 'Mercredi', Thursday: 'Jeudi', Friday: 'Vendredi', Saturday: 'Samedi',
  };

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
            <div style={{ fontSize: '13pt', fontWeight: 'bold', color: '#1e293b', letterSpacing: '0.5px' }}>FICHE ÉTUDIANT</div>
            <div style={{ fontSize: '9pt', color: '#64748b', marginTop: '2px' }}>Imprimé le {new Date().toLocaleDateString('fr-FR')}</div>
          </div>
        </div>

        {/* Personal info */}
        <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ backgroundColor: '#1e293b', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold', letterSpacing: '0.3px' }}>
            INFORMATIONS PERSONNELLES
          </div>
          <div style={{ padding: '8px 10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 24px', fontSize: '10pt' }}>
            <div><span style={{ color: '#64748b' }}>N° Étudiant : </span><strong>{student.id}</strong></div>
            <div><span style={{ color: '#64748b' }}>Statut : </span><strong style={{ textTransform: 'capitalize' }}>{student.status}</strong></div>
            <div><span style={{ color: '#64748b' }}>Nom complet : </span><strong>{student.firstName} {student.lastName}</strong></div>
            <div><span style={{ color: '#64748b' }}>Sexe : </span><strong>{student.gender === 'male' ? 'Masculin' : 'Féminin'}</strong></div>
            <div><span style={{ color: '#64748b' }}>Date de naissance : </span><strong>{new Date(student.dateOfBirth).toLocaleDateString('fr-FR')}</strong></div>
            <div><span style={{ color: '#64748b' }}>Âge : </span><strong>{age} ans</strong></div>
            {student.phone && <div><span style={{ color: '#64748b' }}>Téléphone : </span><strong>{student.phone}</strong></div>}
            {student.email && <div><span style={{ color: '#64748b' }}>Email : </span><strong>{student.email}</strong></div>}
            <div style={{ gridColumn: 'span 2' }}><span style={{ color: '#64748b' }}>Adresse : </span><strong>{student.address}</strong></div>
          </div>
        </div>

        {/* Parent info */}
        {parent && (
          <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
            <div style={{ backgroundColor: '#475569', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold' }}>
              INFORMATIONS PARENTALES
            </div>
            <div style={{ padding: '8px 10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 24px', fontSize: '10pt' }}>
              <div><span style={{ color: '#64748b' }}>Parent / Tuteur : </span><strong>{parent.firstName} {parent.lastName}</strong></div>
              <div><span style={{ color: '#64748b' }}>Téléphone : </span><strong>{parent.phone}</strong></div>
              {parent.phone2 && <div><span style={{ color: '#64748b' }}>Tél. secondaire : </span><strong>{parent.phone2}</strong></div>}
              {parent.email && <div><span style={{ color: '#64748b' }}>Email : </span><strong>{parent.email}</strong></div>}
              {parent.occupation && <div><span style={{ color: '#64748b' }}>Profession : </span><strong>{parent.occupation}</strong></div>}
            </div>
          </div>
        )}

        {/* Enrolled classes */}
        <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ backgroundColor: '#475569', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold' }}>
            CLASSES INSCRITES ({studentEnrollments.length})
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9.5pt' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1pt solid #e2e8f0' }}>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Classe</th>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Matière</th>
                <th style={{ padding: '5px 10px', textAlign: 'right', color: '#475569', fontWeight: '600' }}>Total</th>
                <th style={{ padding: '5px 10px', textAlign: 'right', color: '#475569', fontWeight: '600' }}>Payé</th>
                <th style={{ padding: '5px 10px', textAlign: 'right', color: '#475569', fontWeight: '600' }}>Restant</th>
                <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Statut</th>
              </tr>
            </thead>
            <tbody>
              {studentEnrollments.map((enr, i) => {
                const cls = classes.find(c => c.id === enr.classId);
                const sub = subjects.find(s => s.id === cls?.subjectId);
                return (
                  <tr key={enr.id} style={{ borderBottom: '0.5pt solid #f1f5f9', backgroundColor: i % 2 === 0 ? 'white' : '#fafafa' }}>
                    <td style={{ padding: '5px 10px', fontWeight: '500' }}>{cls?.name || '—'}</td>
                    <td style={{ padding: '5px 10px', color: '#475569' }}>{sub?.name || '—'}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'right' }}>{formatDZD(enr.totalAmount)}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'right', color: '#16a34a' }}>{formatDZD(enr.amountPaid)}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'right', color: enr.amountPaid < enr.totalAmount ? '#dc2626' : '#16a34a' }}>{formatDZD(enr.totalAmount - enr.amountPaid)}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'center', textTransform: 'capitalize' }}>{enr.status}</td>
                  </tr>
                );
              })}
              {studentEnrollments.length === 0 && (
                <tr><td colSpan={6} style={{ padding: '10px', textAlign: 'center', color: '#94a3b8', fontStyle: 'italic' }}>Aucune inscription</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Payment history */}
        <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '20px' }}>
          <div style={{ backgroundColor: '#475569', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold' }}>
            HISTORIQUE DES PAIEMENTS ({studentPayments.length})
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9.5pt' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1pt solid #e2e8f0' }}>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>N° Reçu</th>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Date</th>
                <th style={{ padding: '5px 10px', textAlign: 'right', color: '#475569', fontWeight: '600' }}>Montant</th>
                <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Méthode</th>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Note</th>
              </tr>
            </thead>
            <tbody>
              {studentPayments.map((pay, i) => (
                <tr key={pay.id} style={{ borderBottom: '0.5pt solid #f1f5f9', backgroundColor: i % 2 === 0 ? 'white' : '#fafafa' }}>
                  <td style={{ padding: '5px 10px', fontFamily: 'monospace', fontSize: '9pt' }}>{pay.receiptNumber}</td>
                  <td style={{ padding: '5px 10px', color: '#475569' }}>{new Date(pay.date).toLocaleDateString('fr-FR')}</td>
                  <td style={{ padding: '5px 10px', textAlign: 'right', fontWeight: '600', color: '#16a34a' }}>{formatDZD(pay.amount)}</td>
                  <td style={{ padding: '5px 10px', textAlign: 'center' }}>{pay.method === 'cash' ? 'Espèces' : 'Virement'}</td>
                  <td style={{ padding: '5px 10px', color: '#475569' }}>{pay.note || '—'}</td>
                </tr>
              ))}
              {studentPayments.length === 0 && (
                <tr><td colSpan={5} style={{ padding: '10px', textAlign: 'center', color: '#94a3b8', fontStyle: 'italic' }}>Aucun paiement enregistré</td></tr>
              )}
            </tbody>
          </table>
        </div>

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
            <Link href="/students" className="hover:text-slate-900 flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Étudiants
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900 font-medium">{student.firstName} {student.lastName}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => window.print()} className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-md shadow-sm tooltip-trigger" title="Imprimer fiche">
              <Printer className="w-4 h-4" />
            </button>
            <button onClick={() => setShowEditModal(true)} className="px-3 py-1.5 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 flex items-center">
              <Pencil className="w-4 h-4 mr-1.5" /> Modifier
            </button>
            {student.status !== "archived" && (
              <button onClick={handleArchive} className="px-3 py-1.5 text-sm font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-md hover:bg-amber-100 flex items-center">
                <Archive className="w-4 h-4 mr-1.5" /> Archiver
              </button>
            )}
            <button onClick={() => setShowDeleteConfirm(true)} className="px-3 py-1.5 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md hover:bg-red-100 flex items-center">
              <Trash2 className="w-4 h-4 mr-1.5" /> Supprimer
            </button>
          </div>
        </div>

        {/* Header Card */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl font-bold uppercase shrink-0">
            {student.firstName[0]}{student.lastName[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-slate-900">{student.firstName} {student.lastName}</h1>
              <StatusBadge status={student.status} />
              <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-1 rounded">{student.id}</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 mt-3">
              <div className="flex items-center"><Calendar className="w-4 h-4 mr-1.5 text-slate-400" /> {age} ans ({new Date(student.dateOfBirth).toLocaleDateString('fr-FR')})</div>
              {student.phone && <div className="flex items-center"><Phone className="w-4 h-4 mr-1.5 text-slate-400" /> {student.phone}</div>}
              {student.email && <div className="flex items-center"><Mail className="w-4 h-4 mr-1.5 text-slate-400" /> {student.email}</div>}
              <div className="flex items-center"><MapPin className="w-4 h-4 mr-1.5 text-slate-400" /> {student.address}</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar no-print">
          {(["profil", "classes", "paiements", "presences", "examens"] as const).map((tab) => (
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
                {tab === "profil" && <User className="w-4 h-4 mr-2" />}
                {tab === "classes" && <BookOpen className="w-4 h-4 mr-2" />}
                {tab === "paiements" && <CreditCard className="w-4 h-4 mr-2" />}
                {tab === "presences" && <CheckSquare className="w-4 h-4 mr-2" />}
                {tab === "examens" && <FileText className="w-4 h-4 mr-2" />}
                {tab}
                {tab === "classes" && <span className="ml-2 bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-xs">{studentEnrollments.length}</span>}
              </div>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm min-h-[400px]">
          
          {/* TAB: PROFIL */}
          {activeTab === "profil" && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Informations Parentales</h3>
                {parent ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-slate-500">Nom complet</p>
                      <p className="font-medium text-slate-900">{parent.firstName} {parent.lastName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Profession</p>
                      <p className="text-slate-900">{parent.occupation || 'Non renseigné'}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-slate-500">Contacts</p>
                      <a href={`tel:${parent.phone}`} className="inline-flex items-center text-blue-600 hover:underline"><Phone className="w-4 h-4 mr-2" /> {parent.phone}</a>
                      {parent.phone2 && <a href={`tel:${parent.phone2}`} className="inline-flex items-center text-blue-600 hover:underline"><Phone className="w-4 h-4 mr-2" /> {parent.phone2}</a>}
                      {parent.email && <a href={`mailto:${parent.email}`} className="inline-flex items-center text-blue-600 hover:underline"><Mail className="w-4 h-4 mr-2" /> {parent.email}</a>}
                    </div>
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm">Aucune information parentale.</p>
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Notes Administratives</h3>
                <textarea 
                  className="w-full h-32 p-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Ajouter des notes concernant cet étudiant..."
                  defaultValue={student.notes}
                />
                <div className="mt-2 text-right no-print">
                  <button onClick={() => toast({title: "Notes enregistrées"})} className="px-3 py-1.5 bg-slate-900 text-white text-sm rounded-md">Enregistrer notes</button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: CLASSES */}
          {activeTab === "classes" && (
            <div className="p-0">
              <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl no-print">
                <h3 className="font-semibold text-slate-900">Inscriptions actuelles</h3>
                {/* For MVP, let's open an AddClass mode just redirect to classes list to add from there or we can use the generic modal */}
                <button onClick={() => setShowEnrollModal(true)} className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700">Inscrire dans une classe</button>
              </div>
              {studentEnrollments.length > 0 ? (
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">Classe</th>
                      <th className="px-6 py-3 font-medium">Matière</th>
                      <th className="px-6 py-3 font-medium">Finances</th>
                      <th className="px-6 py-3 font-medium">Statut Paiement</th>
                      <th className="px-6 py-3 font-medium text-right no-print">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {studentEnrollments.map(enr => {
                      const cls = classes.find(c => c.id === enr.classId);
                      const sub = subjects.find(s => s.id === cls?.subjectId);
                      return (
                        <tr key={enr.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4">
                            <EntityLink type="class" id={enr.classId} name={cls?.name || 'Inconnue'} />
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 rounded text-xs font-medium text-white" style={{ backgroundColor: sub?.color || '#ccc' }}>
                              {sub?.name}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col gap-1">
                              <span className="text-slate-900 font-medium">{formatDZD(enr.amountPaid)} / {formatDZD(enr.totalAmount)}</span>
                              <div className="w-full bg-slate-200 rounded-full h-1.5">
                                <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${Math.min(100, (enr.amountPaid / enr.totalAmount) * 100)}%` }}></div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <StatusBadge status={enr.status} />
                          </td>
                          <td className="px-6 py-4 text-right no-print">
                            <button onClick={() => handleRemoveEnrollment(enr.id)} className="text-red-600 hover:text-red-800 text-xs font-medium">Retirer</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-slate-500">Cet étudiant n'est inscrit dans aucune classe.</div>
              )}
            </div>
          )}

          {/* TAB: PAIEMENTS */}
          {activeTab === "paiements" && (
            <div className="p-0">
               <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl no-print">
                <h3 className="font-semibold text-slate-900">Historique des paiements</h3>
                <button onClick={() => setShowPaymentModal(true)} className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700">Enregistrer paiement</button>
              </div>
              {studentPayments.length > 0 ? (
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">Date</th>
                      <th className="px-6 py-3 font-medium">N° Reçu</th>
                      <th className="px-6 py-3 font-medium">Classe</th>
                      <th className="px-6 py-3 font-medium text-right">Montant</th>
                      <th className="px-6 py-3 font-medium text-center">Méthode</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {studentPayments.map(pay => {
                      const cls = classes.find(c => c.id === pay.classId);
                      return (
                        <tr key={pay.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4">{new Date(pay.date).toLocaleDateString('fr-FR')}</td>
                          <td className="px-6 py-4 font-mono text-xs">{pay.receiptNumber}</td>
                          <td className="px-6 py-4 text-slate-600">{cls?.name}</td>
                          <td className="px-6 py-4 font-medium text-slate-900 text-right">{formatDZD(pay.amount)}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-flex px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${pay.method === 'cash' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}`}>
                              {pay.method}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-slate-500">Aucun paiement enregistré.</div>
              )}
            </div>
          )}

          {/* TAB: PRESENCES */}
          {activeTab === "presences" && (
            <div className="p-0">
               <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl no-print">
                <h3 className="font-semibold text-slate-900">Historique des présences</h3>
              </div>
              {studentAttendances.length > 0 ? (
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">Date</th>
                      <th className="px-6 py-3 font-medium">Classe</th>
                      <th className="px-6 py-3 font-medium">Statut</th>
                      <th className="px-6 py-3 font-medium">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {studentAttendances.map(att => {
                      const cls = classes.find(c => c.id === att.classId);
                      return (
                        <tr key={att.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4">{new Date(att.date).toLocaleDateString('fr-FR')}</td>
                          <td className="px-6 py-4 text-slate-600">{cls?.name}</td>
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
                          <td className="px-6 py-4 text-slate-500 text-xs">{att.note}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-slate-500">Aucune présence enregistrée.</div>
              )}
            </div>
          )}

          {/* TAB: EXAMENS */}
          {activeTab === "examens" && (
            <div className="p-0">
               <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl no-print">
                <h3 className="font-semibold text-slate-900">Résultats d'examens</h3>
              </div>
              {exams.some(e => e.results.some(r => r.studentId === student.id)) ? (
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">Examen</th>
                      <th className="px-6 py-3 font-medium">Classe</th>
                      <th className="px-6 py-3 font-medium">Date</th>
                      <th className="px-6 py-3 font-medium">Note</th>
                      <th className="px-6 py-3 font-medium">Résultat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {exams.filter(e => e.results.some(r => r.studentId === student.id)).map(exam => {
                      const cls = classes.find(c => c.id === exam.classId);
                      const result = exam.results.find(r => r.studentId === student.id);
                      if (!result) return null;
                      
                      const isPassing = result.score >= (exam.maxScore / 2);
                      
                      return (
                        <tr key={exam.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 font-medium text-slate-900">{exam.title}</td>
                          <td className="px-6 py-4 text-slate-600">{cls?.name}</td>
                          <td className="px-6 py-4">{new Date(exam.date).toLocaleDateString('fr-FR')}</td>
                          <td className="px-6 py-4 font-bold text-slate-900">{result.score} / {exam.maxScore}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${isPassing ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {isPassing ? 'Admis' : 'Refusé'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-slate-500">Aucun résultat d'examen enregistré.</div>
              )}
            </div>
          )}

        </div>
      </div>
      
      <AddStudentModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        studentId={student.id}
        initialData={student}
      />

      <DeleteConfirmModal 
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title="Supprimer l'étudiant"
        description="Êtes-vous sûr de vouloir supprimer cet étudiant ? Cette action est irréversible et supprimera toutes les inscriptions, paiements et notes associés."
        onConfirm={handleDelete}
      />
      
      <PaymentModal 
        open={showPaymentModal}
        onOpenChange={setShowPaymentModal}
        preselectedStudentId={student.id}
      />
      
      <EnrollStudentModal 
        open={showEnrollModal}
        onOpenChange={setShowEnrollModal}
        classId={""} // Will need to select class inside modal if we do it generic, but we need an EnrollStudentModal version that allows selecting class if not provided
      />
    </Shell>
  );
}
