import { problems } from "@/data/problems";

export function StatsPanel() {
  const total = problems.length;
  const critical = problems.filter(p => p.priority === "Critical").length;
  const high = problems.filter(p => p.priority === "High").length;
  const medium = problems.filter(p => p.priority === "Medium").length;
  const low = problems.filter(p => p.priority === "Low").length;
  
  const validated = problems.filter(p => p.status === "Validated").length;
  const notValidated = problems.filter(p => p.status === "Not Validated").length;

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 sticky top-24 shadow-sm">
      <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6">MVP Overview</h2>
      
      <div className="mb-8">
        <div className="flex items-baseline mb-2">
          <span className="text-4xl font-bold text-slate-900">{total}</span>
          <span className="text-sm text-slate-500 ml-2 font-medium">Problems Identified</span>
        </div>
        
        {/* Progress bar visual */}
        <div className="h-2 w-full bg-slate-100 rounded-full mt-4 overflow-hidden flex">
          <div style={{ width: `${(critical/total)*100}%` }} className="bg-red-500 h-full"></div>
          <div style={{ width: `${(high/total)*100}%` }} className="bg-orange-400 h-full"></div>
          <div style={{ width: `${(medium/total)*100}%` }} className="bg-amber-400 h-full"></div>
          <div style={{ width: `${(low/total)*100}%` }} className="bg-emerald-400 h-full"></div>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        <h3 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Priority Distribution</h3>
        
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center text-slate-600">
            <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
            Critical
          </div>
          <span className="font-medium">{critical}</span>
        </div>
        
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center text-slate-600">
            <div className="w-2 h-2 rounded-full bg-orange-400 mr-2"></div>
            High
          </div>
          <span className="font-medium">{high}</span>
        </div>
        
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center text-slate-600">
            <div className="w-2 h-2 rounded-full bg-amber-400 mr-2"></div>
            Medium
          </div>
          <span className="font-medium">{medium}</span>
        </div>
        
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center text-slate-600">
            <div className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></div>
            Low
          </div>
          <span className="font-medium">{low}</span>
        </div>
      </div>
      
      <div className="pt-6 border-t border-slate-100 space-y-4">
        <h3 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Validation Status</h3>
        
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-600">Validated</span>
          <span className="font-medium text-emerald-600">{validated}</span>
        </div>
        
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-600">Not Validated</span>
          <span className="font-medium text-slate-500">{notValidated}</span>
        </div>
      </div>
    </div>
  );
}
