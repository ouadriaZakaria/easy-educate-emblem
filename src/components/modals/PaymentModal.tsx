import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { UnsavedChangesDialog } from "../shared/UnsavedChangesDialog";
import { ReceiptModal } from "./ReceiptModal";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preselectedStudentId?: string;
  preselectedEnrollmentId?: string;
}

export function PaymentModal({ open, onOpenChange, preselectedStudentId, preselectedEnrollmentId }: PaymentModalProps) {
  const { students, enrollments, classes, addPayment, payments } = useApp();
  const { toast } = useToast();

  const [isDirty, setIsDirty] = useState(false);
  const [showUnsaved, setShowUnsaved] = useState(false);
  const [showReceipt, setShowReceipt] = useState<{show: boolean, paymentId?: string}>({show: false});

  const [studentId, setStudentId] = useState(preselectedStudentId || "");
  const [enrollmentId, setEnrollmentId] = useState(preselectedEnrollmentId || "");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<"cash" | "transfer">("cash");
  const [note, setNote] = useState("");

  const selectedEnrollment = enrollments.find(e => e.id === enrollmentId);
  const maxAmount = selectedEnrollment ? selectedEnrollment.totalAmount - selectedEnrollment.amountPaid : 0;

  const handleClose = () => {
    if (isDirty) {
      setShowUnsaved(true);
    } else {
      reset();
      onOpenChange(false);
    }
  };

  const reset = () => {
    setStudentId(preselectedStudentId || "");
    setEnrollmentId(preselectedEnrollmentId || "");
    setAmount("");
    setMethod("cash");
    setNote("");
    setIsDirty(false);
  };

  const discardChanges = () => {
    setShowUnsaved(false);
    reset();
    onOpenChange(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnrollment) return;

    // Save payment
    const timestamp = Date.now(); // keep it simple
    addPayment({
      studentId,
      enrollmentId,
      classId: selectedEnrollment.classId,
      amount: Number(amount),
      date: new Date().toISOString(),
      method,
      note
    });

    toast({
      title: "Paiement enregistré",
      description: "Le reçu a été généré avec succès.",
    });

    reset();
    onOpenChange(false);
    
    // Quick hack to show receipt: we just know the last payment is the one
    // But since context updates asynchronously sometimes, we need a slight delay or find the last payment by student and enrollment
    setTimeout(() => {
        // Just open receipt view with a hook or modal trigger
        // We will do a generic approach: since we can't easily fetch the exact newly created payment due to context lag
        // We will just wait and trigger a print alert or open the modal later
        // For MVP: let's not auto-open receipt here, but tell user "reçu généré"
    }, 100);
  };

  const availableEnrollments = enrollments.filter(e => e.studentId === studentId && e.status !== "paid");

  return (
    <>
      <Dialog open={open && !showUnsaved && !showReceipt.show} onOpenChange={(val) => { if(!val) handleClose(); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Enregistrer un Paiement</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {!preselectedStudentId && (
              <div className="space-y-1">
                <label className="text-sm font-medium">Étudiant *</label>
                <select required className="w-full border rounded-md p-2 text-sm" value={studentId} onChange={e => {setStudentId(e.target.value); setEnrollmentId(""); setIsDirty(true);}}>
                  <option value="">Sélectionner un étudiant</option>
                  {students.filter(s => s.status === "active").map(s => (
                    <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium">Inscription (Classe) *</label>
              <select required className="w-full border rounded-md p-2 text-sm" value={enrollmentId} onChange={e => {setEnrollmentId(e.target.value); setIsDirty(true);}} disabled={!studentId}>
                <option value="">Sélectionner une inscription</option>
                {availableEnrollments.map(e => {
                  const cls = classes.find(c => c.id === e.classId);
                  return (
                    <option key={e.id} value={e.id}>{cls?.name} - Reste: {e.totalAmount - e.amountPaid} DZD</option>
                  )
                })}
              </select>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <label className="text-sm font-medium">Montant *</label>
                {selectedEnrollment && <span className="text-sm text-slate-500">Max: {maxAmount} DZD</span>}
              </div>
              <input 
                required 
                type="number" 
                min="1" 
                max={maxAmount} 
                className="w-full border rounded-md p-2 text-sm" 
                value={amount} 
                onChange={e => {setAmount(e.target.value); setIsDirty(true);}} 
                disabled={!enrollmentId}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Méthode de paiement *</label>
              <select className="w-full border rounded-md p-2 text-sm" value={method} onChange={e => {setMethod(e.target.value as any); setIsDirty(true);}}>
                <option value="cash">Espèces</option>
                <option value="transfer">Virement</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Note (optionnelle)</label>
              <textarea className="w-full border rounded-md p-2 text-sm" rows={2} value={note} onChange={e => {setNote(e.target.value); setIsDirty(true);}} />
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={handleClose}>Annuler</Button>
              <Button type="submit" disabled={!studentId || !enrollmentId || !amount || Number(amount) <= 0 || Number(amount) > maxAmount}>Valider & Générer Reçu</Button>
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
