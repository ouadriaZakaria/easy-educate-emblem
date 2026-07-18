import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Filter } from "lucide-react";
import { AddScheduleSlotModal } from "@/components/modals/AddScheduleSlotModal";
import { useLocation } from "@/lib/wouter-compat";

export default function Schedule() {
  const { scheduleSlots, classes, classrooms, subjects, teachers } = useApp();
  const [_, setLocation] = useLocation();

  const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
  const [teacherFilter, setTeacherFilter] = useState("all");
  const [roomFilter, setRoomFilter] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const frDays = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8:00 to 18:00

  // Filter slots
  const filteredSlots = scheduleSlots.filter(slot => {
    const cls = classes.find(c => c.id === slot.classId);
    if (!cls) return false;
    
    if (teacherFilter !== "all" && cls.teacherId !== teacherFilter) return false;
    if (roomFilter !== "all" && cls.classroomId !== roomFilter) return false;
    
    return true;
  });

  // Simple date logic for the header display
  const getWeekRangeString = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + (currentWeekOffset * 7));
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);

    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
    return `${startOfWeek.toLocaleDateString('fr-FR', options)} - ${endOfWeek.toLocaleDateString('fr-FR', options)}`;
  };

  return (
    <Shell>
      <div className="py-6 space-y-4 h-[calc(100vh-4rem)] flex flex-col max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Emploi du temps</h1>
            <p className="text-slate-500 text-sm mt-1">Vue hebdomadaire des salles et des cours.</p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Filters */}
            <div className="flex gap-2">
              <select 
                className="py-1.5 pl-3 pr-8 rounded-md border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white"
                value={teacherFilter}
                onChange={(e) => setTeacherFilter(e.target.value)}
              >
                <option value="all">Tous les enseignants</option>
                {teachers.filter(t => t.status === "active").map(t => (
                  <option key={t.id} value={t.id}>{t.firstName} {t.lastName}</option>
                ))}
              </select>
              
              <select 
                className="py-1.5 pl-3 pr-8 rounded-md border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white"
                value={roomFilter}
                onChange={(e) => setRoomFilter(e.target.value)}
              >
                <option value="all">Toutes les salles</option>
                {classrooms.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition flex items-center"
            >
              <Plus className="w-4 h-4 mr-1" /> Ajouter séance
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200 shadow-sm shrink-0">
          <button 
            onClick={() => setCurrentWeekOffset(prev => prev - 1)}
            className="px-3 py-1.5 border border-slate-200 bg-white rounded flex items-center text-sm font-medium hover:bg-slate-50"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Prec
          </button>
          <span className="px-4 py-1.5 font-bold text-slate-700 flex items-center text-sm">
            <CalendarIcon className="w-4 h-4 mr-2 text-slate-400" />
            {getWeekRangeString()} {currentWeekOffset === 0 ? "(Cette semaine)" : ""}
          </span>
          <button 
            onClick={() => setCurrentWeekOffset(prev => prev + 1)}
            className="px-3 py-1.5 border border-slate-200 bg-white rounded flex items-center text-sm font-medium hover:bg-slate-50"
          >
            Suiv <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex-1 overflow-hidden flex flex-col">
          <div className="grid grid-cols-8 border-b border-slate-200 bg-slate-50 shrink-0">
            <div className="p-3 border-r border-slate-200 text-center flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 text-slate-400" />
            </div>
            {days.map((day, i) => {
               // Calculate actual date for header
               const today = new Date();
               const date = new Date(today);
               date.setDate(today.getDate() - today.getDay() + i + (currentWeekOffset * 7));
               const isToday = date.toDateString() === new Date().toDateString();

              return (
                <div key={day} className={`p-2 text-center border-r border-slate-200 last:border-0 ${isToday ? 'bg-blue-50' : ''}`}>
                  <div className={`text-xs font-semibold uppercase ${isToday ? 'text-blue-600' : 'text-slate-500'}`}>{frDays[i]}</div>
                  <div className={`text-lg font-bold ${isToday ? 'text-blue-700' : 'text-slate-900'}`}>{date.getDate()}</div>
                </div>
              )
            })}
          </div>
          
          <div className="flex-1 overflow-y-auto bg-slate-50/50 relative">
            <div className="relative min-w-[800px]" style={{ height: `${hours.length * 80}px` }}>
              {/* Background Grid */}
              <div className="absolute inset-0 grid grid-cols-8">
                <div className="col-span-1 border-r border-slate-200 bg-white relative">
                  {hours.map(hour => (
                    <div key={hour} className="absolute w-full text-right pr-3 text-xs text-slate-500" style={{ top: `${(hour - 8) * 80}px`, transform: 'translateY(-50%)' }}>
                      {hour.toString().padStart(2, '0')}:00
                    </div>
                  ))}
                </div>
                {days.map((day, i) => {
                  const today = new Date();
                  const date = new Date(today);
                  date.setDate(today.getDate() - today.getDay() + i + (currentWeekOffset * 7));
                  const isToday = date.toDateString() === new Date().toDateString();

                  return (
                    <div key={day} className={`col-span-1 border-r border-slate-200 last:border-0 relative ${isToday ? 'bg-blue-50/30' : ''}`}>
                      {hours.map(hour => (
                        <div key={hour} className="absolute w-full border-t border-slate-200/50" style={{ top: `${(hour - 8) * 80}px` }}></div>
                      ))}
                    </div>
                  )
                })}
              </div>

              {/* Event Blocks */}
              {filteredSlots.map(slot => {
                const cls = classes.find(c => c.id === slot.classId);
                const subject = subjects.find(s => s.id === cls?.subjectId);
                const room = classrooms.find(r => r.id === cls?.classroomId);
                const tchr = teachers.find(t => t.id === cls?.teacherId);
                
                const dayIndex = days.indexOf(slot.dayOfWeek);
                if (dayIndex === -1) return null;

                const startHour = parseInt(slot.startTime.split(':')[0]) + parseInt(slot.startTime.split(':')[1])/60;
                const endHour = parseInt(slot.endTime.split(':')[0]) + parseInt(slot.endTime.split(':')[1])/60;
                
                const top = (startHour - 8) * 80;
                const height = (endHour - startHour) * 80;

                return (
                  <div 
                    key={slot.id}
                    onClick={() => setLocation(`/classes/${cls?.id}`)}
                    className="absolute rounded-md border border-white/20 p-2 shadow-sm text-white text-xs overflow-hidden leading-tight transition-transform hover:scale-[1.02] cursor-pointer hover:z-10 group"
                    style={{ 
                      top: `${top + 1}px`, 
                      height: `${height - 2}px`,
                      left: `calc(${(dayIndex + 1) * 12.5}% + 4px)`,
                      width: `calc(12.5% - 8px)`,
                      backgroundColor: subject?.color || '#3B82F6'
                    }}
                    title={`${cls?.name}\n${slot.startTime} - ${slot.endTime}\nSalle: ${room?.name}\nEns: ${tchr?.lastName}`}
                  >
                    <div className="font-bold truncate group-hover:whitespace-normal group-hover:absolute group-hover:bg-inherit group-hover:p-1 group-hover:rounded group-hover:shadow-lg group-hover:z-20">{cls?.name}</div>
                    <div className="opacity-90 truncate mt-0.5">{slot.startTime} - {slot.endTime}</div>
                    <div className="opacity-80 text-[10px] truncate mt-1 bg-black/20 px-1 py-0.5 rounded inline-block">{room?.name}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      
      <AddScheduleSlotModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </Shell>
  );
}
