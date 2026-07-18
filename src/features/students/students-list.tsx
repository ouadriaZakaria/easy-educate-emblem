import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { Search, UserPlus, Filter, Phone, Mail } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Link } from "@/lib/wouter-compat";
import { EmptyState } from "@/components/shared/EmptyState";
import { AddStudentModal } from "@/components/modals/AddStudentModal";

export default function StudentsList() {
  const { students, parents, enrollments } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "archived">("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || student.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getWorstPaymentStatus = (studentId: string) => {
    const studentEnrollments = enrollments.filter(e => e.studentId === studentId);
    if (studentEnrollments.length === 0) return "n/a";
    if (studentEnrollments.some(e => e.status === "overdue")) return "overdue";
    if (studentEnrollments.some(e => e.status === "pending")) return "pending";
    if (studentEnrollments.some(e => e.status === "partial")) return "partial";
    return "paid";
  };

  return (
    <Shell>
      <div className="py-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Étudiants</h1>
            <p className="text-slate-500 text-sm mt-1">Gérez vos inscriptions, dossiers et présences.</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Ajouter Étudiant
          </button>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher par nom, ID..." 
              className="w-full pl-9 pr-4 py-2 rounded-md border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <select 
              className="py-2 pl-3 pr-8 rounded-md border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="all">Tous les statuts</option>
              <option value="active">Actifs</option>
              <option value="archived">Archivés</option>
            </select>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          {filteredStudents.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3 font-medium">Étudiant</th>
                    <th className="px-6 py-3 font-medium">Contact Parent</th>
                    <th className="px-6 py-3 font-medium">Classes</th>
                    <th className="px-6 py-3 font-medium">Paiements</th>
                    <th className="px-6 py-3 font-medium">Statut</th>
                    <th className="px-6 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredStudents.map(student => {
                    const parent = parents.find(p => p.id === student.parentId);
                    const paymentStatus = getWorstPaymentStatus(student.id);
                    
                    return (
                      <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-slate-900">{student.firstName} {student.lastName}</div>
                          <div className="text-slate-500 text-xs mt-0.5">{student.id}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-slate-900">{parent?.firstName} {parent?.lastName}</div>
                          <div className="flex items-center text-slate-500 text-xs mt-0.5">
                            <Phone className="w-3 h-3 mr-1" /> {parent?.phone}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center justify-center px-2 py-1 rounded bg-slate-100 text-slate-700 text-xs font-medium">
                            {student.enrolledClassIds.length} classes
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {paymentStatus !== "n/a" ? (
                            <StatusBadge status={paymentStatus} />
                          ) : (
                            <span className="text-slate-400 text-xs">Aucun forfait</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={student.status} />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link href={`/students/${student.id}`} className="text-blue-600 hover:text-blue-800 font-medium text-xs">
                            Gérer
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState 
              icon={UserPlus} 
              title="Aucun étudiant trouvé" 
              description="Modifiez vos filtres ou ajoutez un nouvel étudiant pour commencer."
            />
          )}
        </div>
      </div>

      <AddStudentModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </Shell>
  );
}
