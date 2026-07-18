import { Link, useLocation } from "@/lib/wouter-compat";
import { 
  LayoutDashboard, Users, GraduationCap, DoorOpen, 
  BookOpen, Calendar, CreditCard, Bell, Settings, Layers 
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useI18n } from "@/context/I18nContext";

export function Sidebar() {
  const [location] = useLocation();
  const { getUnreadNotificationsCount, orgSettings } = useApp();
  const { t } = useI18n();
  
  const unreadCount = getUnreadNotificationsCount();

  const operationsNav = [
    { name: t("nav.dashboard"), href: "/", icon: LayoutDashboard },
    { name: t("nav.students"), href: "/students", icon: Users },
    { name: t("nav.teachers"), href: "/teachers", icon: GraduationCap },
    { name: t("nav.classrooms"), href: "/classrooms", icon: DoorOpen },
    { name: t("nav.classes"), href: "/classes", icon: BookOpen },
    { name: t("nav.schedule"), href: "/schedule", icon: Calendar },
    { name: t("nav.payments"), href: "/payments", icon: CreditCard },
  ];

  const systemNav = [
    { name: t("nav.notifications"), href: "/notifications", icon: Bell, badge: unreadCount },
  ];

  const renderNavItems = (items: any[]) => {
    return items.map((item) => {
      const isActive = item.href === "/" ? location === "/" : location.startsWith(item.href);
      return (
        <Link
          key={item.name}
          href={item.href}
          className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            isActive
              ? "bg-blue-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <div className="flex items-center">
            <item.icon
              className={`w-4 h-4 mr-2.5 shrink-0 ${
                isActive ? "text-white" : "text-slate-400"
              }`}
            />
            {item.name}
          </div>
          {item.badge > 0 && (
            <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none">
              {item.badge}
            </span>
          )}
        </Link>
      );
    });
  };

  return (
    <div className="w-52 bg-white flex flex-col h-screen fixed left-0 top-0 border-r border-slate-200 z-20 no-print">
      {/* Logo area */}
      <div className="h-16 flex items-center px-4 border-b border-slate-100">
        {orgSettings.logoUrl ? (
          <img
            src={orgSettings.logoUrl}
            alt="Logo"
            className="w-6 h-6 mr-2.5 object-contain rounded"
          />
        ) : (
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center mr-2.5 shrink-0">
            <Layers className="text-white w-4 h-4" />
          </div>
        )}
        <span className="text-slate-900 font-bold text-sm tracking-tight truncate">
          {orgSettings.shortName}
        </span>
      </div>

      <div className="flex-1 py-4 px-3 space-y-5 overflow-y-auto">
        <div>
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">
            {t("nav.operations")}
          </div>
          <div className="space-y-0.5">{renderNavItems(operationsNav)}</div>
        </div>

        <div>
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">
            {t("nav.system")}
          </div>
          <div className="space-y-0.5">{renderNavItems(systemNav)}</div>
        </div>
      </div>

      <div className="p-3 border-t border-slate-100">
        <Link
          href="/settings"
          className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            location === "/settings"
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <Settings className={`w-4 h-4 mr-2.5 ${location === "/settings" ? "text-white" : "text-slate-400"}`} />
          {t("nav.settings")}
        </Link>
      </div>
    </div>
  );
}
