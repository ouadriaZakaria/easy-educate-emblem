import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";

interface AddScheduleSlotModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preselectedClassId?: string;
}

export function AddScheduleSlotModal({ open, onOpenChange, preselectedClassId }: AddScheduleSlotModalProps) {
  const { classes, subjects, addScheduleSlot, detectScheduleConflict } = useApp();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    classId: preselectedClassId || "",
    dayOfWeek: "Sunday" as any,
    startTime: "08:00",
    endTime: "10:00"
  });
  
  const [conflict, setConflict] = useState<{hasConflict: boolean, reason: string}>({ hasConflict: false, reason: "" });

  useEffect(() => {
    if (open) {
      setFormData(prev => ({ ...prev, classId: preselectedClassId || "" }));
    }
  }, [open, preselectedClassId]);

  useEffect(() => {
    if (formData.classId && formData.dayOfWeek && formData.startTime && formData.endTime) {
      const result = detectScheduleConflict(formData);
      setConflict(result);
    } else {
      setConflict({ hasConflict: false, reason: "" });
    }
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (conflict.hasConflict) {
      toast({ title: "Conflit d'horaire", description: conflict.reason, variant: "destructive" });
      return;
    }

    addScheduleSlot({
      classId: formData.classId,
      dayOfWeek: formData.dayOfWeek,
      startTime: formData.startTime,
      endTime: formData.endTime,
      recurrence: 'weekly'
    });

    toast({ title: "Séance ajoutée" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Ajouter une séance</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Classe *</label>
            <select required className="w-full border rounded-md p-2 text-sm" value={formData.classId} onChange={e => setFormData({...formData, classId: e.target.value})} disabled={!!preselectedClassId}>
              <option value="">Sélectionner une classe</option>
              {classes.filter(c => c.status === "active").map(c => {
                const sub = subjects.find(s => s.id === c.subjectId);
                return <option key={c.id} value={c.id}>{c.name} ({sub?.name})</option>
              })}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Jour *</label>
            <select required className="w-full border rounded-md p-2 text-sm" value={formData.dayOfWeek} onChange={e => setFormData({...formData, dayOfWeek: e.target.value as any})}>
              <option value="Sunday">Dimanche</option>
              <option value="Monday">Lundi</option>
              <option value="Tuesday">Mardi</option>
              <option value="Wednesday">Mercredi</option>
              <option value="Thursday">Jeudi</option>
              <option value="Friday">Vendredi</option>
              <option value="Saturday">Samedi</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Heure début *</label>
              <input required type="time" className="w-full border rounded-md p-2 text-sm" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Heure fin *</label>
              <input required type="time" className="w-full border rounded-md p-2 text-sm" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} />
            </div>
          </div>

          {conflict.hasConflict && (
            <div className="p-3 bg-red-50 text-red-700 text-sm border border-red-200 rounded-md">
              <strong>Conflit détecté:</strong> {conflict.reason}
            </div>
          )}

          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit" disabled={!formData.classId || conflict.hasConflict}>Enregistrer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
