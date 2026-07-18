import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { ProblemCard } from "@/components/problem-card";
import { StatsPanel } from "@/components/stats-panel";
import { problems, Priority } from "@/data/problems";

export default function ProblemIdentification() {
  const [filter, setFilter] = useState<Priority | "All">("All");
  
  const filteredProblems = filter === "All" 
    ? problems 
    : problems.filter(p => p.priority === filter);

  return (
    <Shell>
      <div className="flex flex-col xl:flex-row gap-8">
        
        {/* Main Content Column */}
        <div className="flex-1 min-w-0">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Problem Identification</h1>
            <p className="text-slate-500 text-sm max-w-2xl">
              Identify and categorize the operational problems faced by tutoring centers before validating the MVP solution architecture.
            </p>
          </div>
          
          {/* Controls Row */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
            <div className="flex space-x-1">
              {(["All", "Critical", "High", "Medium", "Low"] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setFilter(level)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    filter === level 
                      ? 'bg-slate-900 text-white' 
                      : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
            
            <div className="text-sm text-slate-500">
              Showing <span className="font-semibold text-slate-900">{filteredProblems.length}</span> problems
            </div>
          </div>
          
          {/* Problem Cards Grid */}
          {filteredProblems.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-5 pb-12">
              {filteredProblems.map((problem, index) => (
                <ProblemCard key={problem.id} problem={problem} index={index} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border-2 border-dashed border-slate-200 rounded-lg bg-white">
              <p className="text-slate-500 font-medium">No problems found for this filter.</p>
            </div>
          )}
        </div>
        
        {/* Right Sidebar Stats Panel */}
        <div className="w-full xl:w-80 shrink-0">
          <StatsPanel />
        </div>
        
      </div>
    </Shell>
  );
}
