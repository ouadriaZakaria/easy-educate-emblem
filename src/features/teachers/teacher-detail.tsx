import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { useParams, Link, useLocation } from "@/lib/wouter-compat";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EntityLink } from "@/components/shared/EntityLink";
import { 
  User, Phone, Mail, MapPin, Calendar, CreditCard, 
  BookOpen, Clock, FileText, ArrowLeft, Trash2, Printer, Pencil
} from "lucide-react";
import { DeleteConfirmModal } from "@/components/modals/DeleteConfirmModal";
import { useToast } from "@/hooks/use-toast";
import { AddTeacherModal } from "@/components/modals/AddTeacherModal";

export default function TeacherDetail() {
  const { id } = useParams();
  const [_, setLocation] = useLocation();
  const { teachers, subjects, classes, scheduleSlots, classrooms, deleteTeacher, orgSettings } = useApp();
  const { toast } = useToast();
  
  const [activeTab, setActiveTab] = useState<"profil" | "classes" | "horaires" | "salaire">("profil");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const teacher = teachers.find(t => t.id === id);
  if (!teacher) return <Shell><div className="p-8">Enseignant non trouvé</div></Shell>;

  const teacherClasses = classes.filter(c => c.teacherId === id);
  const teacherSubjects = subjects.filter(s => teacher.subjectIds.includes(s.id));
  
  const getTeacherSlots = () => {
    const classIds = teacherClasses.map(c => c.id);
    return scheduleSlots.filter(s => classIds.includes(s.classId));
  };

  const slots = getTeacherSlots();
  
  // Calculate seniority
  const hireDate = new Date(teacher.hireDate);
  const now = new Date();
  const monthsOfService = (now.getFullYear() - hireDate.getFullYear()) * 12 + (now.getMonth() - hireDate.getMonth());

  const formatDZD = (amount: number) => {
    return new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(amount);
  };

  const handleDelete = () => {
    deleteTeacher(teacher.id);
    toast({ title: "Enseignant supprimé" });
    setLocation("/teachers");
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
            <div style={{ fontSize: '13pt', fontWeight: 'bold', color: '#1e293b', letterSpacing: '0.5px' }}>FICHE ENSEIGNANT</div>
            <div style={{ fontSize: '9pt', color: '#64748b', marginTop: '2px' }}>Imprimé le {new Date().toLocaleDateString('fr-FR')}</div>
          </div>
        </div>

        {/* Teacher info */}
        <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ backgroundColor: '#1e293b', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold' }}>
            INFORMATIONS PERSONNELLES
          </div>
          <div style={{ padding: '8px 10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 24px', fontSize: '10pt' }}>
            <div><span style={{ color: '#64748b' }}>N° Enseignant : </span><strong>{teacher.id}</strong></div>
            <div><span style={{ color: '#64748b' }}>Statut : </span><strong style={{ textTransform: 'capitalize' }}>{teacher.status}</strong></div>
            <div><span style={{ color: '#64748b' }}>Nom complet : </span><strong>{teacher.firstName} {teacher.lastName}</strong></div>
            <div><span style={{ color: '#64748b' }}>Ancienneté : </span><strong>{monthsOfService} mois</strong></div>
            {teacher.phone && <div><span style={{ color: '#64748b' }}>Téléphone : </span><strong>{teacher.phone}</strong></div>}
            {teacher.email && <div><span style={{ color: '#64748b' }}>Email : </span><strong>{teacher.email}</strong></div>}
            <div><span style={{ color: '#64748b' }}>Date d'embauche : </span><strong>{new Date(teacher.hireDate).toLocaleDateString('fr-FR')}</strong></div>
            <div><span style={{ color: '#64748b' }}>Salaire mensuel : </span><strong>{formatDZD(teacher.salary)}</strong></div>
            <div style={{ gridColumn: 'span 2' }}><span style={{ color: '#64748b' }}>Matières : </span><strong>{teacherSubjects.map(s => s.name).join(', ')}</strong></div>
            {teacher.qualifications.length > 0 && (
              <div style={{ gridColumn: 'span 2' }}><span style={{ color: '#64748b' }}>Qualifications : </span><strong>{teacher.qualifications.join(', ')}</strong></div>
            )}
            {teacher.address && <div style={{ gridColumn: 'span 2' }}><span style={{ color: '#64748b' }}>Adresse : </span><strong>{teacher.address}</strong></div>}
          </div>
        </div>

        {/* Classes assigned */}
        <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ backgroundColor: '#475569', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold' }}>
            CLASSES ASSIGNÉES ({teacherClasses.length})
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9.5pt' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1pt solid #e2e8f0' }}>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Classe</th>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Matière</th>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Salle</th>
                <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Capacité</th>
                <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Inscrits</th>
                <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Statut</th>
              </tr>
            </thead>
            <tbody>
              {teacherClasses.map((cls, i) => {
                const sub = subjects.find(s => s.id === cls.subjectId);
                const room = classrooms.find(r => r.id === cls.classroomId);
                return (
                  <tr key={cls.id} style={{ borderBottom: '0.5pt solid #f1f5f9', backgroundColor: i % 2 === 0 ? 'white' : '#fafafa' }}>
                    <td style={{ padding: '5px 10px', fontWeight: '500' }}>{cls.name}</td>
                    <td style={{ padding: '5px 10px', color: '#475569' }}>{sub?.name || '—'}</td>
                    <td style={{ padding: '5px 10px', color: '#475569' }}>{room?.name || '—'}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'center' }}>{cls.capacity}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'center' }}>{cls.studentIds.length}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'center', textTransform: 'capitalize' }}>{cls.status}</td>
                  </tr>
                );
              })}
              {teacherClasses.length === 0 && (
                <tr><td colSpan={6} style={{ padding: '10px', textAlign: 'center', color: '#94a3b8', fontStyle: 'italic' }}>Aucune classe assignée</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Schedule */}
        <div style={{ border: '1pt solid #cbd5e1', borderRadius: '3px', overflow: 'hidden', marginBottom: '20px' }}>
          <div style={{ backgroundColor: '#475569', color: 'white', padding: '5px 10px', fontSize: '9.5pt', fontWeight: 'bold' }}>
            EMPLOI DU TEMPS HEBDOMADAIRE
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9.5pt' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1pt solid #e2e8f0' }}>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Jour</th>
                <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Début</th>
                <th style={{ padding: '5px 10px', textAlign: 'center', color: '#475569', fontWeight: '600' }}>Fin</th>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Classe</th>
                <th style={{ padding: '5px 10px', textAlign: 'left', color: '#475569', fontWeight: '600' }}>Salle</th>
              </tr>
            </thead>
            <tbody>
              {slots.sort((a, b) => {
                const order = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
                if (a.dayOfWeek !== b.dayOfWeek) return order.indexOf(a.dayOfWeek) - order.indexOf(b.dayOfWeek);
                return a.startTime.localeCompare(b.startTime);
              }).map((slot, i) => {
                const cls = teacherClasses.find(c => c.id === slot.classId);
                const room = classrooms.find(r => r.id === cls?.classroomId);
                return (
                  <tr key={slot.id} style={{ borderBottom: '0.5pt solid #f1f5f9', backgroundColor: i % 2 === 0 ? 'white' : '#fafafa' }}>
                    <td style={{ padding: '5px 10px', fontWeight: '500' }}>{dayMap[slot.dayOfWeek]}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'center', fontFamily: 'monospace' }}>{slot.startTime}</td>
                    <td style={{ padding: '5px 10px', textAlign: 'center', fontFamily: 'monospace' }}>{slot.endTime}</td>
                    <td style={{ padding: '5px 10px' }}>{cls?.name || '—'}</td>
                    <td style={{ padding: '5px 10px', color: '#475569' }}>{room?.name || '—'}</td>
                  </tr>
                );
              })}
              {slots.length === 0 && (
                <tr><td colSpan={5} style={{ padding: '10px', textAlign: 'center', color: '#94a3b8', fontStyle: 'italic' }}>Aucun créneau planifié</td></tr>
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
            <Link href="/teachers" className="hover:text-slate-900 flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Enseignants
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900 font-medium">{teacher.firstName} {teacher.lastName}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => window.print()} className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 flex items-center shadow-sm">
              <Printer className="w-4 h-4 mr-1.5" /> Imprimer
            </button>
            <button onClick={() => setShowEditModal(true)} className="px-3 py-1.5 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 flex items-center">
              <Pencil className="w-4 h-4 mr-1.5" /> Modifier
            </button>
            <button onClick={() => setShowDeleteConfirm(true)} className="px-3 py-1.5 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md hover:bg-red-100 flex items-center">
              <Trash2 className="w-4 h-4 mr-1.5" /> Supprimer
            </button>
          </div>
        </div>

        {/* Header Card */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="w-20 h-20 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-2xl font-bold uppercase shrink-0">
            {teacher.firstName[0]}{teacher.lastName[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-slate-900">{teacher.firstName} {teacher.lastName}</h1>
              <StatusBadge status={teacher.status} />
              <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-1 rounded">{teacher.id}</span>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-2 mb-3">
              {teacherSubjects.map(sub => (
                <span key={sub.id} className="px-2 py-0.5 rounded text-xs font-medium text-white" style={{ backgroundColor: sub.color }}>
                  {sub.name}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 mt-2">
              {teacher.phone && <div className="flex items-center"><Phone className="w-4 h-4 mr-1.5 text-slate-400" /> {teacher.phone}</div>}
              {teacher.email && <div className="flex items-center"><Mail className="w-4 h-4 mr-1.5 text-slate-400" /> {teacher.email}</div>}
              <div className="flex items-center"><MapPin className="w-4 h-4 mr-1.5 text-slate-400" /> {teacher.address}</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar no-print">
          {(["profil", "classes", "horaires", "salaire"] as const).map((tab) => (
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
                {tab === "horaires" && <Clock className="w-4 h-4 mr-2" />}
                {tab === "salaire" && <CreditCard className="w-4 h-4 mr-2" />}
                {tab === "classes" ? "Classes assignées" : tab === "horaires" ? "Emploi du temps" : tab}
                {tab === "classes" && <span className="ml-2 bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-xs">{teacherClasses.length}</span>}
              </div>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm min-h-[400px]">
          
          {/* TAB: PROFIL */}
          {activeTab === "profil" && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Informations Personnelles</h3>
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 text-sm">
                      <span className="text-slate-500">Date de naissance</span>
                      <span className="col-span-2 font-medium text-slate-900">{new Date(teacher.dateOfBirth).toLocaleDateString('fr-FR')}</span>
                    </div>
                    <div className="grid grid-cols-3 text-sm">
                      <span className="text-slate-500">Lieu de résidence</span>
                      <span className="col-span-2 font-medium text-slate-900">{teacher.address}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Parcours & Qualifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {teacher.qualifications.map((q, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full border border-slate-200">
                        {q}
                      </span>
                    ))}
                    {teacher.qualifications.length === 0 && <span className="text-sm text-slate-500">Aucune qualification renseignée.</span>}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Informations Professionnelles</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 text-sm">
                    <span className="text-slate-500">Date d'embauche</span>
                    <span className="col-span-2 font-medium text-slate-900">{new Date(teacher.hireDate).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm">
                    <span className="text-slate-500">Ancienneté</span>
                    <span className="col-span-2 font-medium text-slate-900">{monthsOfService} mois</span>
                  </div>
                  <div className="grid grid-cols-3 text-sm">
                    <span className="text-slate-500">Statut</span>
                    <span className="col-span-2"><StatusBadge status={teacher.status} /></span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: CLASSES */}
          {activeTab === "classes" && (
            <div className="p-0">
              <div className="p-4 border-b border-slate-200 bg-slate-50 rounded-t-xl">
                <h3 className="font-semibold text-slate-900">Classes Actuelles</h3>
              </div>
              {teacherClasses.length > 0 ? (
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">Nom de la classe</th>
                      <th className="px-6 py-3 font-medium">Matière</th>
                      <th className="px-6 py-3 font-medium">Salle</th>
                      <th className="px-6 py-3 font-medium text-center">Étudiants</th>
                      <th className="px-6 py-3 font-medium text-right">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {teacherClasses.map(cls => {
                      const sub = subjects.find(s => s.id === cls.subjectId);
                      const room = classrooms.find(r => r.id === cls.classroomId);
                      return (
                        <tr key={cls.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 font-medium text-blue-600 hover:underline">
                            <Link href={`/classes/${cls.id}`}>{cls.name}</Link>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 rounded text-xs font-medium text-white" style={{ backgroundColor: sub?.color || '#ccc' }}>
                              {sub?.name}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-600">{room?.name}</td>
                          <td className="px-6 py-4 text-center">
                            <span className="font-medium">{cls.studentIds.length}</span> / {cls.capacity}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <StatusBadge status={cls.status} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-slate-500">Cet enseignant n'a aucune classe assignée.</div>
              )}
            </div>
          )}

          {/* TAB: HORAIRES */}
          {activeTab === "horaires" && (
            <div className="p-0">
               <div className="p-4 border-b border-slate-200 bg-slate-50 rounded-t-xl">
                <h3 className="font-semibold text-slate-900">Emploi du temps</h3>
              </div>
              {slots.length > 0 ? (
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">Jour</th>
                      <th className="px-6 py-3 font-medium">Heure de début</th>
                      <th className="px-6 py-3 font-medium">Heure de fin</th>
                      <th className="px-6 py-3 font-medium">Classe</th>
                      <th className="px-6 py-3 font-medium">Salle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {slots.sort((a, b) => {
                      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                      if (days.indexOf(a.dayOfWeek) !== days.indexOf(b.dayOfWeek)) return days.indexOf(a.dayOfWeek) - days.indexOf(b.dayOfWeek);
                      return a.startTime.localeCompare(b.startTime);
                    }).map(slot => {
                      const cls = classes.find(c => c.id === slot.classId);
                      const room = classrooms.find(r => r.id === cls?.classroomId);
                      const dayMap: Record<string, string> = {
                        'Sunday': 'Dimanche', 'Monday': 'Lundi', 'Tuesday': 'Mardi', 
                        'Wednesday': 'Mercredi', 'Thursday': 'Jeudi', 'Friday': 'Vendredi', 'Saturday': 'Samedi'
                      };
                      return (
                        <tr key={slot.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 font-medium text-slate-900">{dayMap[slot.dayOfWeek]}</td>
                          <td className="px-6 py-4 font-mono text-slate-600">{slot.startTime}</td>
                          <td className="px-6 py-4 font-mono text-slate-600">{slot.endTime}</td>
                          <td className="px-6 py-4">
                            <EntityLink type="class" id={slot.classId} name={cls?.name || ''} />
                          </td>
                          <td className="px-6 py-4 text-slate-600">{room?.name}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-slate-500">Aucune séance planifiée pour cet enseignant.</div>
              )}
            </div>
          )}

          {/* TAB: SALAIRE */}
          {activeTab === "salaire" && (
            <div className="p-6">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                 <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                   <p className="text-sm font-medium text-slate-500 mb-1">Salaire Mensuel de base</p>
                   <h3 className="text-2xl font-bold text-slate-900">{formatDZD(teacher.salary)}</h3>
                 </div>
                 <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                   <p className="text-sm font-medium text-slate-500 mb-1">Mois de service</p>
                   <h3 className="text-2xl font-bold text-slate-900">{monthsOfService}</h3>
                 </div>
                 <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                   <p className="text-sm font-medium text-slate-500 mb-1">Salaire Annuel Estimé</p>
                   <h3 className="text-2xl font-bold text-slate-900">{formatDZD(teacher.salary * 12)}</h3>
                 </div>
               </div>
               <div className="text-center text-slate-500 py-8 border-t border-slate-100">
                 Le module de génération de fiches de paie sera disponible prochainement.
               </div>
            </div>
          )}

        </div>
      </div>
      
      <AddTeacherModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        teacherId={teacher.id}
        initialData={teacher}
      />

      <DeleteConfirmModal 
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title="Supprimer l'enseignant"
        description="Êtes-vous sûr de vouloir supprimer cet enseignant ? Toutes ses classes se retrouveront sans enseignant assigné."
        onConfirm={handleDelete}
      />
    </Shell>
  );
}
