import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { Bell, Check, CheckCircle2, AlertCircle, Calendar, CreditCard, Users, Settings, FileCheck } from "lucide-react";
import { useState } from "react";
import { useLocation } from "@/lib/wouter-compat";

export default function Notifications() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const [_, setLocation] = useLocation();

  const [typeFilter, setTypeFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const getIcon = (type: string) => {
    switch(type) {
      case 'payment_overdue': return <CreditCard className="w-5 h-5 text-red-500" />;
      case 'exam_upcoming': return <FileCheck className="w-5 h-5 text-blue-500" />;
      case 'birthday': return <Calendar className="w-5 h-5 text-pink-500" />;
      case 'capacity': return <Users className="w-5 h-5 text-amber-500" />;
      case 'package_expiry': return <AlertCircle className="w-5 h-5 text-orange-500" />;
      default: return <Bell className="w-5 h-5 text-slate-500" />;
    }
  };

  const handleNavigate = (type: string, entityType: string, entityId: string) => {
    if (type === 'payment_overdue' || type === 'package_expiry' || (type === 'general' && entityType === 'student')) {
      setLocation(`/students/${entityId}`);
    } else if (type === 'exam_upcoming') {
      setLocation(`/exams`);
    } else if (type === 'conflict') {
      setLocation(`/schedule`);
    } else if (type === 'birthday' && entityType === 'teacher') {
      setLocation(`/teachers/${entityId}`);
    } else if (type === 'birthday' && entityType === 'student') {
      setLocation(`/students/${entityId}`);
    } else if (type === 'capacity') {
      setLocation(`/classes/${entityId}`);
    } else if (entityType === 'class') {
      setLocation(`/classes/${entityId}`);
    }
  };

  const filteredNotifs = notifications.filter(n => {
    if (typeFilter !== "all" && n.type !== typeFilter) return false;
    if (priorityFilter !== "all" && n.priority !== priorityFilter) return false;
    return true;
  });

  const unreadCount = filteredNotifs.filter(n => !n.isRead).length;

  return (
    <Shell>
      <div className="py-6 max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
            <p className="text-slate-500 text-sm mt-1">Vous avez {unreadCount} alertes non lues.</p>
          </div>
          {unreadCount > 0 && (
            <button 
              onClick={markAllNotificationsRead}
              className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center px-3 py-1.5 bg-blue-50 rounded-md"
            >
              <Check className="w-4 h-4 mr-1" /> Tout marquer comme lu
            </button>
          )}
        </div>

        <div className="flex gap-4 mb-4">
          <select className="border rounded-md px-3 py-2 text-sm" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
            <option value="all">Tous les types</option>
            <option value="payment_overdue">Paiements</option>
            <option value="exam_upcoming">Examens</option>
            <option value="birthday">Anniversaires</option>
            <option value="capacity">Capacité</option>
            <option value="package_expiry">Forfaits</option>
            <option value="general">Général</option>
          </select>
          <select className="border rounded-md px-3 py-2 text-sm" value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
            <option value="all">Toutes les priorités</option>
            <option value="high">Haute</option>
            <option value="medium">Moyenne</option>
            <option value="low">Basse</option>
          </select>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm divide-y divide-slate-100">
          {filteredNotifs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(notif => (
            <div key={notif.id} className={`p-4 flex gap-4 transition-colors relative ${!notif.isRead ? 'bg-blue-50/40 border-l-2 border-blue-500' : 'hover:bg-slate-50 border-l-2 border-transparent'}`}>
              <div className="mt-1 flex-shrink-0 cursor-pointer" onClick={() => handleNavigate(notif.type, notif.entityType, notif.entityId)}>
                {getIcon(notif.type)}
              </div>
              <div className="flex-1 cursor-pointer" onClick={() => handleNavigate(notif.type, notif.entityType, notif.entityId)}>
                <div className="flex justify-between items-start mb-1">
                  <h4 className={`text-sm ${!notif.isRead ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                    {notif.title}
                  </h4>
                  <span className="text-xs text-slate-400 whitespace-nowrap ml-4">
                    {new Date(notif.createdAt).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                <p className={`text-sm ${!notif.isRead ? 'text-slate-700' : 'text-slate-500'}`}>
                  {notif.body}
                </p>
                <div className="mt-2 text-xs font-medium text-blue-600 flex items-center group">
                  Voir les détails <span className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </div>
              </div>
              {!notif.isRead && (
                <button 
                  onClick={(e) => { e.stopPropagation(); markNotificationRead(notif.id); }}
                  className="flex-shrink-0 mt-1 text-blue-600 hover:text-blue-800 tooltip-trigger z-10"
                  title="Marquer comme lu"
                >
                  <CheckCircle2 className="w-5 h-5" />
                </button>
              )}
            </div>
          ))}
          {filteredNotifs.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              <Bell className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p>Aucune notification ne correspond aux filtres.</p>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
