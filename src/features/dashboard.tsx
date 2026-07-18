import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { Users, BookOpen, Clock, AlertCircle, TrendingUp, DoorOpen } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EntityLink } from "@/components/shared/EntityLink";
import { Link, useLocation } from "@/lib/wouter-compat";
import { AddStudentModal } from "@/components/modals/AddStudentModal";
import { PaymentModal } from "@/components/modals/PaymentModal";

export default function Dashboard() {
  const { 
    getDashboardStats, 
    scheduleSlots, 
    payments,
    notifications,
    exams,
    classes,
    classrooms,
    teachers
  } = useApp();
  
  const [_, setLocation] = useLocation();
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const stats = getDashboardStats();
  
  // Format currency
  const formatDZD = (amount: number) => {
    return new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(amount);
  };

  // Get today's classes
  const todayDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaysClasses = scheduleSlots
    .filter(s => s.dayOfWeek.toLowerCase() === todayDay.toLowerCase())
    .map(slot => {
      const cls = classes.find(c => c.id === slot.classId);
      const room = classrooms.find(r => r.id === cls?.classroomId);
      const teacher = teachers.find(t => t.id === cls?.teacherId);
      return { slot, cls, room, teacher };
    })
    .sort((a,b) => a.slot.startTime.localeCompare(b.slot.startTime));

  const recentPayments = [...payments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
  const unreadNotifications = notifications.filter(n => !n.isRead).slice(0, 5);
  
  const now = new Date();
  const upcomingExams = exams.filter(e => new Date(e.date) >= now).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()).slice(0, 3);

  const dayMap: Record<string, string> = {
    'Sunday': 'Dimanche', 'Monday': 'Lundi', 'Tuesday': 'Mardi', 
    'Wednesday': 'Mercredi', 'Thursday': 'Jeudi', 'Friday': 'Vendredi', 'Saturday': 'Samedi'
  };

  return (
    <Shell>
      <div className="py-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
          <div className="flex gap-2">
            <button onClick={() => setIsAddStudentOpen(true)} className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition">Nouvel étudiant</button>
            <button onClick={() => setIsPaymentOpen(true)} className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-50 transition">Encaisser paiement</button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div onClick={() => setLocation('/students')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-blue-400 hover:shadow-md transition-all">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Étudiants Actifs</p>
                <h3 className="text-2xl font-bold text-slate-900">{stats.activeStudents}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <Users className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div onClick={() => setLocation('/classes')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-emerald-400 hover:shadow-md transition-all">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Classes Actives</p>
                <h3 className="text-2xl font-bold text-slate-900">{stats.activeClasses}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                <BookOpen className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div onClick={() => setLocation('/payments?filter=overdue')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-red-400 hover:shadow-md transition-all">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Paiements en retard</p>
                <h3 className="text-2xl font-bold text-slate-900">{stats.overduePayments}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div onClick={() => setLocation('/classrooms')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-purple-400 hover:shadow-md transition-all">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Salles Disponibles</p>
                <h3 className="text-2xl font-bold text-slate-900">{stats.availableRooms}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                <DoorOpen className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Classes */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Cours d'aujourd'hui</h3>
              <span className="text-sm text-slate-500">{dayMap[todayDay] || todayDay}</span>
            </div>
            <div className="p-0 flex-1 h-[280px] overflow-y-auto">
              {todaysClasses.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {todaysClasses.map((item, i) => (
                    <div key={i} className="px-5 py-3 hover:bg-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-sm font-semibold text-slate-700 w-16">
                          {item.slot.startTime}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{item.cls?.name}</p>
                          <p className="text-xs text-slate-500">{item.teacher?.firstName} {item.teacher?.lastName} • {item.room?.name}</p>
                        </div>
                      </div>
                      <Link href={`/classes/${item.cls?.id}`} className="text-sm text-blue-600 font-medium hover:underline">Gérer</Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500 flex flex-col items-center justify-center h-full">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                  <p>Aucun cours aujourd'hui</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Payments */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Paiements récents</h3>
              <Link href="/payments" className="text-sm text-blue-600 hover:underline">Tout voir</Link>
            </div>
            <div className="p-0 flex-1 h-[280px] overflow-y-auto">
              {recentPayments.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {recentPayments.map((payment) => (
                    <div key={payment.id} className="px-5 py-3 hover:bg-slate-50 flex items-center justify-between">
                      <div>
                        <EntityLink type="student" id={payment.studentId} name={`Reçu ${payment.receiptNumber}`} className="text-sm font-medium text-slate-900" />
                        <p className="text-xs text-slate-500">{new Date(payment.date).toLocaleDateString('fr-FR')}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-slate-900">{formatDZD(payment.amount)}</p>
                        <span className="text-xs text-slate-500 capitalize">{payment.method}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500 flex flex-col items-center justify-center h-full">
                  <p>Aucun paiement récent</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Third Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Notifications */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Notifications récentes</h3>
              <Link href="/notifications" className="text-sm text-blue-600 hover:underline">Tout voir</Link>
            </div>
            <div className="p-0 flex-1 min-h-[200px]">
              {unreadNotifications.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {unreadNotifications.map((notification) => (
                    <div key={notification.id} className="px-5 py-3 hover:bg-slate-50 flex items-start gap-3">
                      <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${notification.priority === 'high' ? 'bg-red-500' : notification.priority === 'medium' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                      <div>
                        <p className="text-sm font-medium text-slate-900">{notification.title}</p>
                        <p className="text-xs text-slate-600 line-clamp-1">{notification.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500">
                  <p>Aucune notification non lue</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Upcoming Exams */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Examens à venir</h3>
              <Link href="/exams" className="text-sm text-blue-600 hover:underline">Tout voir</Link>
            </div>
            <div className="p-0 flex-1 min-h-[200px]">
              {upcomingExams.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {upcomingExams.map((exam) => {
                    const cls = classes.find(c => c.id === exam.classId);
                    return (
                      <div key={exam.id} className="px-5 py-3 hover:bg-slate-50 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-slate-900">{exam.title}</p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                            <span>{cls?.name}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-900">{new Date(exam.date).toLocaleDateString('fr-FR')}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500">
                  <p>Aucun examen à venir</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <AddStudentModal open={isAddStudentOpen} onOpenChange={setIsAddStudentOpen} />
      <PaymentModal open={isPaymentOpen} onOpenChange={setIsPaymentOpen} />
    </Shell>
  );
}
