import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { DoorOpen, MonitorPlay, Users } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Link } from "@/lib/wouter-compat";
import { useState } from "react";
import { AddClassroomModal } from "@/components/modals/AddClassroomModal";
import type { Classroom } from "@/types";

export default function Classrooms() {
  const { classrooms, scheduleSlots, classes } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Classroom | null>(null);

  return (
    <Shell>
      <div className="py-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Salles de cours</h1>
            <p className="text-slate-500 text-sm mt-1">Gérez l'infrastructure et la capacité de votre centre.</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
          >
            Ajouter une salle
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {classrooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
            >
              <div
                className={`h-2 w-full ${
                  room.status === "available"
                    ? "bg-green-500"
                    : room.status === "occupied"
                    ? "bg-amber-500"
                    : "bg-red-500"
                }`}
              />
              <div className="p-5 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-slate-900">{room.name}</h3>
                  <StatusBadge status={room.status} />
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-slate-600">
                    <Users className="w-4 h-4 mr-2 text-slate-400" />
                    Capacité: <strong className="ml-1 text-slate-900">{room.capacity} places</strong>
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                    <DoorOpen className="w-4 h-4 mr-2 text-slate-400" />
                    Étage: <span className="ml-1 text-slate-900">{room.floor}</span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Équipement
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {room.equipment.map((eq, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded border border-slate-200"
                      >
                        <MonitorPlay className="w-3 h-3 mr-1" /> {eq}
                      </span>
                    ))}
                    {room.equipment.length === 0 && (
                      <span className="text-xs text-slate-400 italic">Aucun équipement</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-slate-100 bg-slate-50 flex justify-between">
                <button
                  onClick={() => setEditingRoom(room)}
                  className="text-xs font-medium text-blue-600 hover:text-blue-800"
                >
                  Modifier
                </button>
                <Link
                  href={`/classrooms/${room.id}`}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  Voir planning
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add modal */}
      <AddClassroomModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />

      {/* Edit modal */}
      {editingRoom && (
        <AddClassroomModal
          open={!!editingRoom}
          onOpenChange={(open) => { if (!open) setEditingRoom(null); }}
          roomId={editingRoom.id}
          initialData={editingRoom}
        />
      )}
    </Shell>
  );
}
