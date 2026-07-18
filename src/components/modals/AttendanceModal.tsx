import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { UnsavedChangesDialog } from "../shared/UnsavedChangesDialog";

interface AttendanceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classId: string;
}

export function AttendanceModal({ open, onOpenChange, classId }: AttendanceModalProps) {
  const { classes, students, markAttendance, scheduleSlots } = useApp();
  const { toast } = useToast();

  const cls = classes.find(c => c.id === classId);
  const enrolledStudents = students.filter(s => cls?.studentIds.includes(s.id));
  const slotsForClass = scheduleSlots.filter(s => s.classId === classId);
  
  const [isDirty, setIsDirty] = useState(false);
  const [showUnsaved, setShowUnsaved] = useState(false);

  // Map of studentId -> { status, note }
  const [attendanceData, setAttendanceData] = useState<Record<string, { status: "present" | "absent" | "late" | "excused", note: string }>>({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [slotId, setSlotId] = useState(slotsForClass[0]?.id || "");

  useEffect(() => {
    if (open && enrolledStudents.length > 0) {
      const initial: any = {};
      enrolledStudents.forEach(s => {
        initial[s.id] = { status: "present", note: "" };
      });
      setAttendanceData(initial);
      setSlotId(slotsForClass[0]?.id || "");
    }
  }, [open, enrolledStudents.length]);

  const handleClose = () => {
    if (isDirty) {
      setShowUnsaved(true);
    } else {
      onOpenChange(false);
    }
  };

  const discardChanges = () => {
    setShowUnsaved(false);
    setIsDirty(false);
    onOpenChange(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slotId) return;

    Object.entries(attendanceData).forEach(([studentId, data]) => {
      markAttendance({
        studentId,
        classId,
        scheduleSlotId: slotId,
        date,
        status: data.status,
        note: data.note
      });
    });

    toast({
      title: "Présences enregistrées",
      description: "Les présences ont été mises à jour.",
    });

    setIsDirty(false);
    onOpenChange(false);
  };

  const handleStatusChange = (studentId: string, status: "present" | "absent" | "late" | "excused") => {
    setAttendanceData(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], status }
    }));
    setIsDirty(true);
  };

  const handleNoteChange = (studentId: string, note: string) => {
    setAttendanceData(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], note }
    }));
    setIsDirty(true);
  };

  if (!cls) return null;

  return (
    <>
      <Dialog open={open && !showUnsaved} onOpenChange={(val) => { if(!val) handleClose(); }}>
        <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Faire l'appel - {cls.name}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4 flex-1 overflow-hidden flex flex-col">
            <div className="grid grid-cols-2 gap-4 shrink-0">
              <div className="space-y-1">
                <label className="text-sm font-medium">Date</label>
                <input required type="date" className="w-full border rounded-md p-2 text-sm" value={date} onChange={e => {setDate(e.target.value); setIsDirty(true);}} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Séance</label>
                <select required className="w-full border rounded-md p-2 text-sm" value={slotId} onChange={e => {setSlotId(e.target.value); setIsDirty(true);}}>
                  {slotsForClass.map(s => <option key={s.id} value={s.id}>{s.dayOfWeek} {s.startTime} - {s.endTime}</option>)}
                </select>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto border rounded-md">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 sticky top-0 border-b">
                  <tr>
                    <th className="px-4 py-2 font-medium">Étudiant</th>
                    <th className="px-4 py-2 font-medium">Statut</th>
                    <th className="px-4 py-2 font-medium">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {enrolledStudents.map(student => (
                    <tr key={student.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium">{student.firstName} {student.lastName}</td>
                      <td className="px-4 py-3">
                        <select 
                          className={`border rounded p-1 text-xs font-medium ${
                            attendanceData[student.id]?.status === 'absent' ? 'bg-red-50 text-red-700' :
                            attendanceData[student.id]?.status === 'late' ? 'bg-amber-50 text-amber-700' :
                            attendanceData[student.id]?.status === 'excused' ? 'bg-slate-100 text-slate-700' :
                            'bg-green-50 text-green-700'
                          }`}
                          value={attendanceData[student.id]?.status || "present"}
                          onChange={(e) => handleStatusChange(student.id, e.target.value as any)}
                        >
                          <option value="present">Présent</option>
                          <option value="absent">Absent</option>
                          <option value="late">En retard</option>
                          <option value="excused">Excusé</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <input 
                          placeholder="Motif..." 
                          className="w-full border rounded px-2 py-1 text-xs"
                          value={attendanceData[student.id]?.note || ""}
                          onChange={(e) => handleNoteChange(student.id, e.target.value)}
                        />
                      </td>
                    </tr>
                  ))}
                  {enrolledStudents.length === 0 && (
                    <tr><td colSpan={3} className="text-center py-4 text-slate-500">Aucun étudiant inscrit</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <DialogFooter className="pt-2 shrink-0">
              <Button type="button" variant="outline" onClick={handleClose}>Annuler</Button>
              <Button type="submit" disabled={enrolledStudents.length === 0 || !slotId}>Enregistrer Présences</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      <UnsavedChangesDialog 
        open={showUnsaved} 
        onContinue={() => setShowUnsaved(false)}
        onDiscard={discardChanges}
      />
    </>
  );
}
