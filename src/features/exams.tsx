import { useState } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { FileCheck, Plus, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "@/lib/wouter-compat";
import { AddExamModal } from "@/components/modals/AddExamModal";
import { EnterResultsModal } from "@/components/modals/EnterResultsModal";
import { EntityLink } from "@/components/shared/EntityLink";

export default function Exams() {
  const { exams, classes, subjects, students } = useApp();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [resultsModalExamId, setResultsModalExamId] = useState("");
  const [expandedExamId, setExpandedExamId] = useState("");

  const now = new Date();
  
  const upcomingExams = exams.filter(e => new Date(e.date) >= now).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const pastExams = exams.filter(e => new Date(e.date) < now).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getPassRate = (exam: any, enrolledCount: number) => {
    if (exam.results.length === 0) return 0;
    const passes = exam.results.filter((r: any) => r.score >= (exam.maxScore / 2)).length;
    return Math.round((passes / enrolledCount) * 100) || 0;
  };

  return (
    <Shell>
      <div className="py-6 space-y-8 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Examens & Évaluations</h1>
            <p className="text-slate-500 text-sm mt-1">Planifiez les examens, saisissez les notes et suivez les résultats.</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4 mr-2" />
            Créer examen
          </button>
        </div>

        {/* UPCOMING EXAMS */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            À venir
            <span className="ml-2 bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">{upcomingExams.length}</span>
          </h2>
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            {upcomingExams.length > 0 ? (
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3 font-medium">Titre</th>
                    <th className="px-6 py-3 font-medium">Classe</th>
                    <th className="px-6 py-3 font-medium">Matière</th>
                    <th className="px-6 py-3 font-medium">Date</th>
                    <th className="px-6 py-3 font-medium">Durée / Max</th>
                    <th className="px-6 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {upcomingExams.map(exam => {
                    const cls = classes.find(c => c.id === exam.classId);
                    const sub = subjects.find(s => s.id === cls?.subjectId);
                    return (
                      <tr key={exam.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">{exam.title}</td>
                        <td className="px-6 py-4"><EntityLink type="class" id={exam.classId} name={cls?.name || ''} /></td>
                        <td className="px-6 py-4 text-slate-600">
                          <span className="px-2 py-1 rounded text-xs font-medium text-white" style={{backgroundColor: sub?.color || '#ccc'}}>{sub?.name}</span>
                        </td>
                        <td className="px-6 py-4 font-medium">{new Date(exam.date).toLocaleDateString('fr-FR')}</td>
                        <td className="px-6 py-4 text-slate-600">{exam.duration} min / {exam.maxScore} pts</td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => { setResultsModalExamId(exam.id); }} className="text-blue-600 hover:text-blue-800 text-xs font-medium">Modifier</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="p-8 text-center text-slate-500">Aucun examen à venir.</div>
            )}
          </div>
        </div>

        {/* PAST EXAMS */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            Passés
            <span className="ml-2 bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs">{pastExams.length}</span>
          </h2>
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden divide-y divide-slate-100">
            {pastExams.length > 0 ? pastExams.map(exam => {
              const cls = classes.find(c => c.id === exam.classId);
              const sub = subjects.find(s => s.id === cls?.subjectId);
              const enrolledCount = cls ? cls.studentIds.length : 0;
              const isExpanded = expandedExamId === exam.id;
              const passRate = getPassRate(exam, enrolledCount);

              return (
                <div key={exam.id} className="flex flex-col">
                  {/* Row header */}
                  <div className={`flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 transition-colors ${isExpanded ? 'bg-slate-50' : ''}`} onClick={() => setExpandedExamId(isExpanded ? "" : exam.id)}>
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                        <FileCheck className="w-5 h-5" />
                      </div>
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <div>
                          <div className="font-semibold text-slate-900">{exam.title}</div>
                          <div className="text-xs text-slate-500">{new Date(exam.date).toLocaleDateString('fr-FR')}</div>
                        </div>
                        <div>
                          <EntityLink type="class" id={exam.classId} name={cls?.name || ''} className="font-medium text-sm" />
                          <div className="text-xs text-slate-500 mt-0.5">{sub?.name}</div>
                        </div>
                        <div>
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${exam.results.length === enrolledCount && enrolledCount > 0 ? 'bg-green-100 text-green-800' : exam.results.length > 0 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>
                            {exam.results.length} / {enrolledCount} notes
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-500">Réussite:</span>
                          <span className={`text-sm font-bold ${passRate >= 50 ? 'text-green-600' : 'text-amber-600'}`}>{passRate}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={(e) => { e.stopPropagation(); setResultsModalExamId(exam.id); }} className="px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-medium rounded-md hover:bg-blue-100">
                        Saisir notes
                      </button>
                      {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="p-4 bg-white border-t border-slate-100 pl-18">
                      {exam.results.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                          {exam.results.map(r => {
                            const student = students.find(s => s.id === r.studentId);
                            const passed = r.score >= (exam.maxScore / 2);
                            return (
                              <div key={r.studentId} className="flex justify-between items-center p-2 rounded border border-slate-100 bg-slate-50/50">
                                <span className="text-sm font-medium text-slate-700 truncate pr-2">{student?.firstName} {student?.lastName}</span>
                                <span className={`text-sm font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>{r.score}</span>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-sm text-slate-500 italic py-2">Aucune note saisie pour cet examen.</div>
                      )}
                    </div>
                  )}
                </div>
              );
            }) : (
              <div className="p-8 text-center text-slate-500">Aucun examen passé.</div>
            )}
          </div>
        </div>
      </div>

      <AddExamModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
      {resultsModalExamId && <EnterResultsModal open={true} onOpenChange={() => setResultsModalExamId("")} examId={resultsModalExamId} />}
    </Shell>
  );
}
