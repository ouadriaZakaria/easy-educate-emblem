import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";

interface EnterResultsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  examId: string;
}

export function EnterResultsModal({ open, onOpenChange, examId }: EnterResultsModalProps) {
  const { exams, classes, students, updateExam } = useApp();
  const { toast } = useToast();

  const exam = exams.find(e => e.id === examId);
  const cls = classes.find(c => c.id === exam?.classId);
  const enrolledStudents = students.filter(s => cls?.studentIds.includes(s.id));

  // local state map for results studentId -> score string
  const [resultsMap, setResultsMap] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open && exam) {
      const init: Record<string, string> = {};
      enrolledStudents.forEach(s => {
        const existing = exam.results.find(r => r.studentId === s.id);
        init[s.id] = existing ? existing.score.toString() : "";
      });
      setResultsMap(init);
    }
  }, [open, exam, enrolledStudents.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exam) return;

    const newResults = Object.entries(resultsMap)
      .filter(([_, score]) => score !== "")
      .map(([studentId, score]) => ({
        studentId,
        score: Number(score)
      }));

    updateExam(examId, { results: newResults });
    toast({ title: "Notes enregistrées" });
    onOpenChange(false);
  };

  if (!exam || !cls) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Saisir les notes - {exam.title}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="flex-1 overflow-hidden flex flex-col mt-4">
          <div className="flex-1 overflow-y-auto border rounded-md">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 sticky top-0 border-b">
                <tr>
                  <th className="px-4 py-2 font-medium">Étudiant</th>
                  <th className="px-4 py-2 font-medium w-32 text-right">Note / {exam.maxScore}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {enrolledStudents.map(student => (
                  <tr key={student.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium">{student.firstName} {student.lastName}</td>
                    <td className="px-4 py-3 text-right">
                      <input 
                        type="number" 
                        min="0"
                        max={exam.maxScore}
                        step="0.25"
                        placeholder="--"
                        className="w-20 border rounded px-2 py-1 text-sm text-right"
                        value={resultsMap[student.id] || ""}
                        onChange={(e) => setResultsMap({...resultsMap, [student.id]: e.target.value})}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DialogFooter className="pt-4 shrink-0">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit">Enregistrer les notes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
