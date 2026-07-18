import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { UnsavedChangesDialog } from "../shared/UnsavedChangesDialog";

interface AddExamModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preselectedClassId?: string;
  examIdToEdit?: string; // If provided, edit mode vs create
}

export function AddExamModal({ open, onOpenChange, preselectedClassId, examIdToEdit }: AddExamModalProps) {
  const { classes, exams, addExam, updateExam, subjects } = useApp();
  const { toast } = useToast();

  const [isDirty, setIsDirty] = useState(false);
  const [showUnsaved, setShowUnsaved] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    classId: preselectedClassId || "",
    date: new Date().toISOString().split('T')[0],
    duration: "60",
    maxScore: "20"
  });

  useEffect(() => {
    if (examIdToEdit && open) {
      const exam = exams.find(e => e.id === examIdToEdit);
      if (exam) {
        setFormData({
          title: exam.title,
          classId: exam.classId,
          date: exam.date,
          duration: exam.duration.toString(),
          maxScore: exam.maxScore.toString()
        });
      }
    } else if (open) {
      setFormData({
        title: "",
        classId: preselectedClassId || "",
        date: new Date().toISOString().split('T')[0],
        duration: "60",
        maxScore: "20"
      });
    }
    setIsDirty(false);
  }, [examIdToEdit, open, preselectedClassId, exams]);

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
    if (examIdToEdit) {
      updateExam(examIdToEdit, {
        title: formData.title,
        classId: formData.classId,
        date: formData.date,
        duration: Number(formData.duration) || 60,
        maxScore: Number(formData.maxScore) || 20,
      });
      toast({ title: "Examen mis à jour" });
    } else {
      addExam({
        title: formData.title,
        classId: formData.classId,
        date: formData.date,
        duration: Number(formData.duration) || 60,
        maxScore: Number(formData.maxScore) || 20,
      });
      toast({ title: "Examen planifié" });
    }
    setIsDirty(false);
    onOpenChange(false);
  };

  const isValid = formData.title && formData.classId && formData.date && formData.duration && formData.maxScore;

  return (
    <>
      <Dialog open={open && !showUnsaved} onOpenChange={(val) => { if(!val) handleClose(); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{examIdToEdit ? "Modifier l'Examen" : "Planifier un Examen"}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Titre de l'examen *</label>
              <input required placeholder="ex: Contrôle N°1" className="w-full border rounded-md p-2 text-sm" value={formData.title} onChange={e => {setFormData({...formData, title: e.target.value}); setIsDirty(true);}} />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Classe *</label>
              <select required className="w-full border rounded-md p-2 text-sm" value={formData.classId} onChange={e => {setFormData({...formData, classId: e.target.value}); setIsDirty(true);}} disabled={!!preselectedClassId}>
                <option value="">Sélectionner une classe</option>
                {classes.filter(c => c.status === "active").map(c => {
                  const sub = subjects.find(s => s.id === c.subjectId);
                  return <option key={c.id} value={c.id}>{c.name} ({sub?.name})</option>
                })}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Date *</label>
              <input required type="date" className="w-full border rounded-md p-2 text-sm" value={formData.date} onChange={e => {setFormData({...formData, date: e.target.value}); setIsDirty(true);}} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium">Durée (min) *</label>
                <input required type="number" min="15" step="15" className="w-full border rounded-md p-2 text-sm" value={formData.duration} onChange={e => {setFormData({...formData, duration: e.target.value}); setIsDirty(true);}} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Note sur *</label>
                <input required type="number" min="5" className="w-full border rounded-md p-2 text-sm" value={formData.maxScore} onChange={e => {setFormData({...formData, maxScore: e.target.value}); setIsDirty(true);}} />
              </div>
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={handleClose}>Annuler</Button>
              <Button type="submit" disabled={!isValid}>{examIdToEdit ? "Enregistrer" : "Planifier"}</Button>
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
