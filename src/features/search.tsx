import { Shell } from "@/components/layout/shell";
import { EmptyState } from "@/components/shared/EmptyState";
import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  return (
    <Shell>
      <div className="max-w-4xl mx-auto py-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Recherche globale</h1>
        <div className="relative mb-8">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Tapez pour rechercher étudiants, professeurs, reçus, classes..." 
            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
            autoFocus
          />
        </div>
        <EmptyState 
          icon={SearchIcon}
          title="Résultats de recherche"
          description="Commencez à taper ci-dessus pour chercher dans toute la base de données."
        />
      </div>
    </Shell>
  );
}