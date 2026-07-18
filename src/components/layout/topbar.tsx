import { useState } from "react";
import { Search, User, Building, Palette, Globe, LogOut, Bell } from "lucide-react";
import { useLocation } from "@/lib/wouter-compat";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";

export function Topbar() {
  const [_, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const { orgSettings, getUnreadNotificationsCount } = useApp();
  const { toast } = useToast();
  const unreadCount = getUnreadNotificationsCount();

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    toast({ title: "Déconnexion en cours…" });
    setTimeout(() => {
      window.location.reload();
    }, 800);
  };

  const goTo = (tab: string) => {
    setLocation(`/settings?tab=${tab}`);
  };

  // Derive initials from org shortName
  const initials = orgSettings.shortName
    .split(" ")
    .map(w => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "AD";

  return (
    <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 w-full no-print">
      <div className="flex items-center text-sm">
        <span className="text-slate-500 mr-2">Centre:</span>
        <span className="font-semibold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-md">
          {orgSettings.name}
        </span>
      </div>

      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative w-64">
          <Search
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 cursor-pointer"
            onClick={() =>
              searchQuery.trim() &&
              setLocation(`/search?q=${encodeURIComponent(searchQuery)}`)
            }
          />
          <input
            type="text"
            placeholder="Rechercher (étudiants, reçus...)"
            className="w-full h-9 pl-9 pr-4 rounded-md border border-slate-200 bg-slate-50/50 text-sm shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500 focus-visible:bg-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>

        {/* Notification bell */}
        <button
          onClick={() => setLocation("/notifications")}
          className="relative p-2 rounded-full hover:bg-slate-100 transition-colors"
          title="Notifications"
        >
          <Bell className="w-5 h-5 text-slate-500" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[9px] font-bold min-w-[16px] h-4 flex items-center justify-center rounded-full px-1 leading-none">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>

        {/* User avatar + popover */}
        <Popover>
          <PopoverTrigger asChild>
            <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold ring-2 ring-transparent hover:ring-blue-200 cursor-pointer transition-all select-none">
              {initials}
            </div>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-56 p-2">
            <div className="px-2 py-2 border-b border-slate-100 mb-1">
              <p className="text-sm font-semibold text-slate-900">Ahmed Directeur</p>
              <p className="text-xs text-slate-500">Administrateur</p>
            </div>
            <div className="space-y-0.5">
              <button
                onClick={() => goTo("general")}
                className="w-full flex items-center px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-100 rounded-md"
              >
                <User className="w-4 h-4 mr-2 text-slate-400" />
                Mon profil
              </button>
              <button
                onClick={() => goTo("organisation")}
                className="w-full flex items-center px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-100 rounded-md"
              >
                <Building className="w-4 h-4 mr-2 text-slate-400" />
                Organisation
              </button>
              <button
                onClick={() => goTo("apparence")}
                className="w-full flex items-center px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-100 rounded-md"
              >
                <Palette className="w-4 h-4 mr-2 text-slate-400" />
                Apparence
              </button>
              <button
                onClick={() => goTo("langue")}
                className="w-full flex items-center px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-100 rounded-md"
              >
                <Globe className="w-4 h-4 mr-2 text-slate-400" />
                Langue & Région
              </button>
            </div>
            <div className="mt-1 pt-1 border-t border-slate-100">
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-2 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-md font-medium"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Se déconnecter
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
