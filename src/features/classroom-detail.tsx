import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { useParams, Link } from "@/lib/wouter-compat";
import { ArrowLeft, Users, DoorOpen, MonitorPlay, Calendar as CalendarIcon } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EntityLink } from "@/components/shared/EntityLink";
import { AddClassroomModal } from "@/components/modals/AddClassroomModal";

export default function ClassroomDetail() {
  const { id } = useParams();
  const { classrooms, scheduleSlots, classes, teachers, subjects } = useApp();
  const [showEditModal, setShowEditModal] = useState(false);

  const room = classrooms.find(r => r.id === id);
  if (!room) return <Shell><div className="p-8">Salle non trouvée</div></Shell>;

  const roomClasses = classes.filter(c => c.classroomId === id);
  const roomSlots = scheduleSlots.filter(s => roomClasses.map(c => c.id).includes(s.classId));

  const todayDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  const todaySlots = roomSlots.filter(s => s.dayOfWeek.toLowerCase() === todayDay.toLowerCase())
                              .sort((a,b) => a.startTime.localeCompare(b.startTime));

  const dayMap: Record<string, string> = {
    'Sunday': 'Dimanche', 'Monday': 'Lundi', 'Tuesday': 'Mardi',
    'Wednesday': 'Mercredi', 'Thursday': 'Jeudi', 'Friday': 'Vendredi', 'Saturday': 'Samedi'
  };

  return (
    <Shell>
      <div className="py-6 space-y-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center text-sm text-slate-500">
            <Link href="/classrooms" className="hover:text-slate-900 flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" /> Salles
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900 font-medium">{room.name}</span>
          </div>
          <button
            onClick={() => setShowEditModal(true)}
            className="px-4 py-2 bg-white border border-slate-200 rounded-md text-sm font-medium hover:bg-slate-50 text-slate-700"
          >
            Modifier la salle
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Room Info */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 mb-4">
                  <DoorOpen className="w-8 h-8" />
                </div>
                <StatusBadge status={room.status} />
              </div>

              <h1 className="text-2xl font-bold text-slate-900 mb-4">{room.name}</h1>

              <div className="space-y-4">
                <div className="flex items-center text-sm text-slate-600">
                  <Users className="w-5 h-5 mr-3 text-slate-400" />
                  <span className="font-medium text-slate-900">{room.capacity} places</span>
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <DoorOpen className="w-5 h-5 mr-3 text-slate-400" />
                  Étage: <span className="ml-1 text-slate-900">{room.floor}</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Équipements</p>
                <div className="flex flex-wrap gap-2">
                  {room.equipment.map((eq, i) => (
                    <span key={i} className="inline-flex items-center px-2.5 py-1.5 bg-slate-100 text-slate-700 text-sm rounded-md border border-slate-200">
                      <MonitorPlay className="w-4 h-4 mr-1.5 text-slate-400" /> {eq}
                    </span>
                  ))}
                  {room.equipment.length === 0 && <span className="text-sm text-slate-500 italic">Aucun équipement</span>}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Statistiques</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <p className="text-2xl font-bold text-slate-900">{roomClasses.length}</p>
                    <p className="text-xs text-slate-500">Classes y sont affectées</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <p className="text-2xl font-bold text-slate-900">{roomSlots.length}</p>
                    <p className="text-xs text-slate-500">Créneaux / semaine</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Schedules */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="p-5 border-b border-slate-200 bg-slate-50">
                <h3 className="font-bold text-slate-900 flex items-center">
                  <CalendarIcon className="w-5 h-5 mr-2 text-slate-500" />
                  Planning d'aujourd'hui ({dayMap[todayDay] || todayDay})
                </h3>
              </div>
              <div className="p-0">
                {todaySlots.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {todaySlots.map(slot => {
                      const cls = classes.find(c => c.id === slot.classId);
                      const sub = subjects.find(s => s.id === cls?.subjectId);
                      const teacher = teachers.find(t => t.id === cls?.teacherId);
                      return (
                        <div key={slot.id} className="p-4 hover:bg-slate-50 flex items-center gap-4">
                          <div className="w-32 shrink-0 font-mono font-medium text-slate-700 bg-slate-100 px-3 py-1.5 rounded-md text-center">
                            {slot.startTime} - {slot.endTime}
                          </div>
                          <div className="w-1.5 self-stretch rounded-full" style={{ backgroundColor: sub?.color || '#3b82f6' }}></div>
                          <div className="flex-1">
                            <p className="font-bold text-slate-900"><EntityLink type="class" id={cls?.id||''} name={cls?.name||''} /></p>
                            <p className="text-sm text-slate-500 mt-1">{sub?.name} • Prof. {teacher?.lastName}</p>
                          </div>
                          <div className="text-sm font-medium">
                            {cls?.studentIds.length} <span className="text-slate-400">élèves</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-8 text-center text-slate-500">
                    <p>Aucun cours prévu aujourd'hui dans cette salle.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex justify-between items-center">
                <h3 className="font-bold text-slate-900">Planning Complet (hebdomadaire)</h3>
                <Link href="/schedule" className="text-sm font-medium text-blue-600 hover:text-blue-800">Voir la grille</Link>
              </div>
              <div className="p-0">
                {roomSlots.length > 0 ? (
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3 font-medium">Jour</th>
                        <th className="px-4 py-3 font-medium">Horaire</th>
                        <th className="px-4 py-3 font-medium">Classe</th>
                        <th className="px-4 py-3 font-medium">Enseignant</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {roomSlots.sort((a,b) => {
                        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                        if (a.dayOfWeek !== b.dayOfWeek) return days.indexOf(a.dayOfWeek) - days.indexOf(b.dayOfWeek);
                        return a.startTime.localeCompare(b.startTime);
                      }).map(slot => {
                        const cls = classes.find(c => c.id === slot.classId);
                        const tchr = teachers.find(t => t.id === cls?.teacherId);
                        return (
                          <tr key={slot.id} className="hover:bg-slate-50">
                            <td className="px-4 py-3 font-medium text-slate-900">{dayMap[slot.dayOfWeek]}</td>
                            <td className="px-4 py-3 font-mono text-slate-600">{slot.startTime} - {slot.endTime}</td>
                            <td className="px-4 py-3"><EntityLink type="class" id={slot.classId} name={cls?.name || ''} /></td>
                            <td className="px-4 py-3 text-slate-600">{tchr?.firstName} {tchr?.lastName}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-8 text-center text-slate-500">Cette salle n'est utilisée pour aucun cours hebdomadaire.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit modal */}
      <AddClassroomModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        roomId={room.id}
        initialData={room}
      />
    </Shell>
  );
}
