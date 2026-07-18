import { Problem } from "@/data/problems";
import { CheckCircle2, Circle, Clock, Tag, Workflow } from "lucide-react";
import { motion } from "framer-motion";

const priorityColors = {
  Critical: "bg-red-50 text-red-700 border-red-200",
  High: "bg-orange-50 text-orange-700 border-orange-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Low: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const impactColors = {
  High: "bg-slate-100 text-slate-700 border-slate-200",
  Medium: "bg-slate-50 text-slate-600 border-slate-200",
  Low: "bg-slate-50 text-slate-500 border-slate-200",
};

const statusIcons = {
  "Validated": <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mr-1.5" />,
  "In Progress": <Clock className="w-3.5 h-3.5 text-amber-600 mr-1.5" />,
  "Not Validated": <Circle className="w-3.5 h-3.5 text-slate-400 mr-1.5" />,
};

export function ProblemCard({ problem, index }: { problem: Problem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-base text-slate-900 leading-tight group-hover:text-slate-700 transition-colors">
          {problem.title}
        </h3>
        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${priorityColors[problem.priority]} ml-3 whitespace-nowrap`}>
          {problem.priority}
        </span>
      </div>
      
      <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
        {problem.description}
      </p>
      
      <div className="space-y-3 mt-auto pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">Impact</span>
          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${impactColors[problem.impact]}`}>
            {problem.impact}
          </span>
        </div>
        
        <div className="flex items-center text-xs text-slate-600">
          <Workflow className="w-3.5 h-3.5 mr-2 text-slate-400 shrink-0" />
          <span className="truncate">{problem.currentProcess}</span>
        </div>
        
        <div className="flex items-center text-xs text-slate-600">
          <Tag className="w-3.5 h-3.5 mr-2 text-slate-400 shrink-0" />
          <span className="truncate font-medium text-slate-800">{problem.potentialModule}</span>
        </div>
        
        <div className="flex items-center mt-2 pt-2 text-xs font-medium text-slate-600">
          {statusIcons[problem.status]}
          {problem.status}
        </div>
      </div>
    </motion.div>
  );
}
