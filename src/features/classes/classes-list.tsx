import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { BookOpen, Users, Plus } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EntityLink } from "@/components/shared/EntityLink";
import { AddClassModal } from "@/components/modals/AddClassModal";

export default function ClassesList() {
  const { classes, subjects, teachers, classrooms, scheduleSlots } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const getClassScheduleString = (classId: string) => {
    const slots = scheduleSlots.filter(s => s.classId === classId);
    if (slots.length === 0) return "Non planifié";
    
    // Map english days to French abbr for brevity
    const dayMap: Record<string, string> = {
      'Sunday': 'Dim', 'Monday': 'Lun', 'Tuesday': 'Mar', 
      'Wednesday': 'Mer', 'Thursday': 'Jeu', 'Friday': 'Ven', 'Saturday': 'Sam'
    };

    return slots.map(s => `${dayMap[s.dayOfWeek]} ${s.startTime.split(':')[0]}h`).join(' & ');
  };

  return (
    <Shell>
      <div className="py-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Groupes de Classes</h1>
            <p className="text-slate-500 text-sm mt-1">Organisez vos séances par matière et par niveau.</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle Classe
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 font-medium">Nom de la classe</th>
                <th className="px-6 py-3 font-medium">Matière</th>
                <th className="px-6 py-3 font-medium">Enseignant</th>
                <th className="px-6 py-3 font-medium">Horaires</th>
                <th className="px-6 py-3 font-medium text-center">Inscrits</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {classes.map(cls => {
                const subject = subjects.find(s => s.id === cls.subjectId);
                const teacher = teachers.find(t => t.id === cls.teacherId);
                const room = classrooms.find(r => r.id === cls.classroomId);
                const scheduleStr = getClassScheduleString(cls.id);
                
                const enrollmentRatio = cls.studentIds.length / cls.capacity;
                const capacityColor = enrollmentRatio >= 1 ? "text-red-600 bg-red-50" : enrollmentRatio > 0.8 ? "text-amber-600 bg-amber-50" : "text-green-600 bg-green-50";

                return (
                  <tr key={cls.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{cls.name}</div>
                      <div className="text-slate-500 text-xs mt-0.5">{cls.level} • {room?.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded text-xs font-medium text-white" style={{ backgroundColor: subject?.color || '#ccc' }}>
                        {subject?.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <EntityLink type="teacher" id={teacher?.id || ''} name={`${teacher?.firstName} ${teacher?.lastName}`} />
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-700 font-medium bg-slate-100 px-2 py-1 rounded text-xs">{scheduleStr}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-bold ${capacityColor}`}>
                        {cls.studentIds.length} / {cls.capacity}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <EntityLink type="class" id={cls.id} name="Gérer" className="text-xs" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      <AddClassModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </Shell>
  );
}
