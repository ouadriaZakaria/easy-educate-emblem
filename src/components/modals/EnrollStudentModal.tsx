import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { UnsavedChangesDialog } from "../shared/UnsavedChangesDialog";

interface EnrollStudentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classId?: string; // Optional: If provided, student selects class. If not, class is fixed.
}

export function EnrollStudentModal({ open, onOpenChange, classId: preselectedClassId }: EnrollStudentModalProps) {
  const { students, classes, packages, addEnrollment } = useApp();
  const { toast } = useToast();

  const [isDirty, setIsDirty] = useState(false);
  const [showUnsaved, setShowUnsaved] = useState(false);

  const [studentId, setStudentId] = useState("");
  const [classId, setClassId] = useState(preselectedClassId || "");
  const [packageId, setPackageId] = useState("");

  const cls = classes.find(c => c.id === classId);
  const availableStudents = students.filter(s => s.status === 'active' && (!cls || !cls.studentIds.includes(s.id)));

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
    setStudentId("");
    if (!preselectedClassId) setClassId("");
    setPackageId("");
    onOpenChange(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pkg = packages.find(p => p.id === packageId);
    if (!pkg) return;

    addEnrollment({
      studentId,
      classId,
      packageId,
      totalAmount: pkg.price,
      amountPaid: 0,
      status: "pending"
    });

    toast({
      title: "Étudiant inscrit",
      description: "L'étudiant a été ajouté à la classe avec succès.",
    });
    
    setIsDirty(false);
    setStudentId("");
    if (!preselectedClassId) setClassId("");
    setPackageId("");
    onOpenChange(false);
  };

  const pkg = packages.find(p => p.id === packageId);

  return (
    <>
      <Dialog open={open && !showUnsaved} onOpenChange={(val) => { if(!val) handleClose(); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Inscrire un Étudiant</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {!preselectedClassId && (
              <div className="space-y-1">
                <label className="text-sm font-medium">Classe *</label>
                <select required className="w-full border rounded-md p-2 text-sm" value={classId} onChange={e => {setClassId(e.target.value); setIsDirty(true);}}>
                  <option value="">Sélectionner une classe</option>
                  {classes.filter(c => c.status === "active").map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium">Étudiant *</label>
              <select required className="w-full border rounded-md p-2 text-sm" value={studentId} onChange={e => {setStudentId(e.target.value); setIsDirty(true);}} disabled={!classId && !preselectedClassId}>
                <option value="">Sélectionner un étudiant non inscrit</option>
                {availableStudents.map(s => (
                  <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Forfait *</label>
              <select required className="w-full border rounded-md p-2 text-sm" value={packageId} onChange={e => {setPackageId(e.target.value); setIsDirty(true);}}>
                <option value="">Sélectionner un forfait</option>
                {packages.map(p => (
                  <option key={p.id} value={p.id}>{p.name} - {p.price} DZD</option>
                ))}
              </select>
            </div>

            {pkg && (
               <div className="p-3 bg-blue-50 border border-blue-100 rounded-md text-sm text-blue-900">
                 Montant total à régler : <strong>{pkg.price} DZD</strong>
               </div>
            )}

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={handleClose}>Annuler</Button>
              <Button type="submit" disabled={!studentId || !classId || !packageId}>Inscrire</Button>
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
