import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { Plus, Trash2, Printer, Search } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EntityLink } from "@/components/shared/EntityLink";
import { Link } from "@/lib/wouter-compat";
import { AddTeacherModal } from "@/components/modals/AddTeacherModal";
import { useState } from "react";
import { DeleteConfirmModal } from "@/components/modals/DeleteConfirmModal";
import { useLocation } from "@/lib/wouter-compat";
import { useToast } from "@/hooks/use-toast";

export default function TeachersList() {
  const { teachers, subjects, classes } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredTeachers = teachers.filter(t => 
    t.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Shell>
      <div className="py-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Enseignants</h1>
            <p className="text-slate-500 text-sm mt-1">Gérez le corps professoral et leurs affectations.</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4 mr-2" />
            Ajouter Enseignant
          </button>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher un enseignant..." 
              className="w-full pl-9 pr-4 py-2 rounded-md border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 font-medium">Enseignant</th>
                <th className="px-6 py-3 font-medium">Spécialités</th>
                <th className="px-6 py-3 font-medium">Classes Actuelles</th>
                <th className="px-6 py-3 font-medium">Statut</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredTeachers.map(teacher => {
                const teacherSubjects = subjects.filter(s => teacher.subjectIds.includes(s.id));
                const teacherClassesCount = classes.filter(c => c.teacherId === teacher.id && c.status === 'active').length;
                
                return (
                  <tr key={teacher.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                          {teacher.firstName[0]}{teacher.lastName[0]}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">{teacher.firstName} {teacher.lastName}</div>
                          <div className="text-slate-500 text-xs mt-0.5">{teacher.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {teacherSubjects.map(sub => (
                          <span key={sub.id} className="px-2 py-0.5 rounded text-xs font-medium text-white" style={{ backgroundColor: sub.color }}>
                            {sub.name}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium">
                      {teacherClassesCount} classes
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={teacher.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/teachers/${teacher.id}`} className="text-blue-600 hover:text-blue-800 font-medium text-xs">
                        Profil complet
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <AddTeacherModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </Shell>
  );
}
