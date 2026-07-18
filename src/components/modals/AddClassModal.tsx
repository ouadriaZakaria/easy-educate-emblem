import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { UnsavedChangesDialog } from "../shared/UnsavedChangesDialog";

interface AddClassModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddClassModal({ open, onOpenChange }: AddClassModalProps) {
  const { subjects, teachers, classrooms, addClassGroup } = useApp();
  const { toast } = useToast();

  const [isDirty, setIsDirty] = useState(false);
  const [showUnsaved, setShowUnsaved] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    subjectId: "",
    teacherId: "",
    classroomId: "",
    capacity: "",
    level: "",
    startDate: new Date().toISOString().split('T')[0],
    endDate: "",
  });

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
    setFormData({
      name: "",
      subjectId: "",
      teacherId: "",
      classroomId: "",
      capacity: "",
      level: "",
      startDate: new Date().toISOString().split('T')[0],
      endDate: "",
    });
    onOpenChange(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addClassGroup({
      name: formData.name,
      subjectId: formData.subjectId,
      teacherId: formData.teacherId,
      classroomId: formData.classroomId,
      capacity: Number(formData.capacity) || 15,
      level: formData.level,
      startDate: formData.startDate,
      endDate: formData.endDate,
      status: "active",
    });

    toast({
      title: "Succès",
      description: "Classe ajoutée avec succès",
    });
    
    setIsDirty(false);
    onOpenChange(false);
  };

  const activeTeachers = teachers.filter(t => t.status === "active");
  
  // Optionally filter teachers based on selected subject
  const availableTeachers = formData.subjectId 
    ? activeTeachers.filter(t => t.subjectIds.includes(formData.subjectId))
    : activeTeachers;

  const isValid = formData.name && formData.subjectId && formData.teacherId && formData.classroomId && formData.capacity && formData.level;

  return (
    <>
      <Dialog open={open && !showUnsaved} onOpenChange={(val) => { if(!val) handleClose(); }}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Nouvelle Classe</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium">Nom de la classe *</label>
                <input required placeholder="ex: 3AS Maths Groupe 1" className="w-full border rounded-md p-2 text-sm" value={formData.name} onChange={e => {setFormData({...formData, name: e.target.value}); setIsDirty(true);}} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Niveau *</label>
                <input required placeholder="ex: 3ème Secondaire" className="w-full border rounded-md p-2 text-sm" value={formData.level} onChange={e => {setFormData({...formData, level: e.target.value}); setIsDirty(true);}} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Matière *</label>
                <select required className="w-full border rounded-md p-2 text-sm" value={formData.subjectId} onChange={e => {setFormData({...formData, subjectId: e.target.value, teacherId: ""}); setIsDirty(true);}}>
                  <option value="">Sélectionner une matière</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.level})</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Enseignant *</label>
                <select required className="w-full border rounded-md p-2 text-sm" value={formData.teacherId} onChange={e => {setFormData({...formData, teacherId: e.target.value}); setIsDirty(true);}}>
                  <option value="">Sélectionner un enseignant</option>
                  {availableTeachers.map(t => <option key={t.id} value={t.id}>{t.firstName} {t.lastName}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Salle *</label>
                <select required className="w-full border rounded-md p-2 text-sm" value={formData.classroomId} onChange={e => {
                  const r = classrooms.find(room => room.id === e.target.value);
                  setFormData({...formData, classroomId: e.target.value, capacity: r ? r.capacity.toString() : formData.capacity}); 
                  setIsDirty(true);
                }}>
                  <option value="">Sélectionner une salle</option>
                  {classrooms.map(c => <option key={c.id} value={c.id}>{c.name} (Capacité: {c.capacity})</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Capacité *</label>
                <input required type="number" min="1" className="w-full border rounded-md p-2 text-sm" value={formData.capacity} onChange={e => {setFormData({...formData, capacity: e.target.value}); setIsDirty(true);}} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Date de début</label>
                <input type="date" className="w-full border rounded-md p-2 text-sm" value={formData.startDate} onChange={e => {setFormData({...formData, startDate: e.target.value}); setIsDirty(true);}} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Date de fin</label>
                <input type="date" className="w-full border rounded-md p-2 text-sm" value={formData.endDate} onChange={e => {setFormData({...formData, endDate: e.target.value}); setIsDirty(true);}} />
              </div>
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={handleClose}>Annuler</Button>
              <Button type="submit" disabled={!isValid}>Créer la classe</Button>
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
