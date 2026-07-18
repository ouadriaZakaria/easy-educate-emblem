import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { UnsavedChangesDialog } from "../shared/UnsavedChangesDialog";
import type { Classroom } from "@/types";

interface AddClassroomModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** When provided the modal is in edit mode */
  roomId?: string;
  initialData?: Partial<Classroom>;
}

export function AddClassroomModal({ open, onOpenChange, roomId, initialData }: AddClassroomModalProps) {
  const { addClassroom, updateClassroom } = useApp();
  const { toast } = useToast();
  const isEditMode = !!roomId;

  const [isDirty, setIsDirty] = useState(false);
  const [showUnsaved, setShowUnsaved] = useState(false);

  const defaultForm = {
    name: "",
    capacity: "",
    floor: "",
    equipment: "",
    status: "available" as "available" | "maintenance",
  };

  const [formData, setFormData] = useState(defaultForm);

  // Populate form when editing
  useEffect(() => {
    if (open && initialData) {
      setFormData({
        name: initialData.name ?? "",
        capacity: initialData.capacity != null ? String(initialData.capacity) : "",
        floor: initialData.floor != null ? String(initialData.floor) : "",
        equipment: (initialData.equipment ?? []).join(", "),
        status: (initialData.status as "available" | "maintenance") ?? "available",
      });
      setIsDirty(false);
    } else if (open && !initialData) {
      setFormData(defaultForm);
      setIsDirty(false);
    }
  }, [open, roomId]);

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
    setFormData(defaultForm);
    onOpenChange(false);
  };

  const set = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      name: formData.name,
      capacity: Number(formData.capacity) || 0,
      floor: Number(formData.floor) || 0,
      equipment: formData.equipment
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      status: formData.status,
    };

    if (isEditMode && roomId) {
      updateClassroom(roomId, data);
      toast({ title: "Salle modifiée avec succès" });
    } else {
      addClassroom(data);
      toast({ title: "Salle ajoutée avec succès" });
    }

    setIsDirty(false);
    onOpenChange(false);
  };

  const isValid = !!formData.name && !!formData.capacity;

  return (
    <>
      <Dialog open={open && !showUnsaved} onOpenChange={(val) => { if (!val) handleClose(); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{isEditMode ? "Modifier la salle" : "Ajouter une salle"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Nom de la salle *</label>
              <input
                required
                placeholder="ex: Salle A"
                className="w-full border border-slate-200 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                value={formData.name}
                onChange={(e) => set("name", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium">Capacité *</label>
                <input
                  required
                  type="number"
                  min="1"
                  max="200"
                  className="w-full border border-slate-200 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={formData.capacity}
                  onChange={(e) => set("capacity", e.target.value)}
                />
                <p className="text-xs text-slate-400">Max: 200 places</p>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Étage</label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  className="w-full border border-slate-200 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={formData.floor}
                  onChange={(e) => set("floor", e.target.value)}
                />
                <p className="text-xs text-slate-400">Max: 20</p>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Équipements (séparés par virgule)</label>
              <input
                placeholder="Tableau blanc, Projecteur..."
                className="w-full border border-slate-200 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                value={formData.equipment}
                onChange={(e) => set("equipment", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Statut</label>
              <select
                className="w-full border border-slate-200 rounded-md p-2 text-sm bg-white"
                value={formData.status}
                onChange={(e) => set("status", e.target.value)}
              >
                <option value="available">Disponible</option>
                <option value="maintenance">En maintenance</option>
              </select>
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={handleClose}>
                Annuler
              </Button>
              <Button type="submit" disabled={!isValid}>
                {isEditMode ? "Enregistrer les modifications" : "Ajouter la salle"}
              </Button>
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
