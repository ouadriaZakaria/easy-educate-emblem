import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { UnsavedChangesDialog } from "../shared/UnsavedChangesDialog";
import type { Teacher } from "@/types";

interface AddTeacherModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** When provided the modal is in edit mode */
  teacherId?: string;
  initialData?: Partial<Teacher>;
}

// Algerian phone format: 05/06/07 + 8 digits
const PHONE_REGEX = /^0[5-7]\d{8}$/;
// Name: letters (including accented), spaces, hyphens, apostrophes
const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/;

export function AddTeacherModal({ open, onOpenChange, teacherId, initialData }: AddTeacherModalProps) {
  const { subjects, addTeacher, updateTeacher } = useApp();
  const { toast } = useToast();
  const isEditMode = !!teacherId;

  const [isDirty, setIsDirty] = useState(false);
  const [showUnsaved, setShowUnsaved] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const defaultForm = {
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    subjectIds: [] as string[],
    salary: "",
    hireDate: new Date().toISOString().split('T')[0],
    dateOfBirth: "",
    address: "",
    qualifications: "",
  };

  const [formData, setFormData] = useState(defaultForm);

  // Populate form when editing
  useEffect(() => {
    if (open && initialData) {
      setFormData({
        firstName: initialData.firstName ?? "",
        lastName: initialData.lastName ?? "",
        phone: initialData.phone ?? "",
        email: initialData.email ?? "",
        subjectIds: initialData.subjectIds ?? [],
        salary: initialData.salary != null ? String(initialData.salary) : "",
        hireDate: initialData.hireDate ?? new Date().toISOString().split('T')[0],
        dateOfBirth: initialData.dateOfBirth ?? "",
        address: initialData.address ?? "",
        qualifications: (initialData.qualifications ?? []).join(", "),
      });
      setIsDirty(false);
      setErrors({});
    } else if (open && !initialData) {
      setFormData(defaultForm);
      setIsDirty(false);
      setErrors({});
    }
  }, [open, teacherId]);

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
    setErrors({});
    onOpenChange(false);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!NAME_REGEX.test(formData.firstName)) newErrors.firstName = "Lettres uniquement (pas de chiffres)";
    if (!NAME_REGEX.test(formData.lastName)) newErrors.lastName = "Lettres uniquement (pas de chiffres)";
    if (!PHONE_REGEX.test(formData.phone)) newErrors.phone = "Format: 0XXXXXXXXX (05, 06 ou 07)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const set = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
    if (errors[field]) setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const teacherData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      phone: formData.phone,
      email: formData.email,
      subjectIds: formData.subjectIds,
      salary: Math.min(Number(formData.salary) || 0, 500000),
      hireDate: formData.hireDate,
      status: "active" as const,
      qualifications: formData.qualifications.split(',').map(q => q.trim()).filter(Boolean),
      dateOfBirth: formData.dateOfBirth,
      address: formData.address,
      assignedClassIds: initialData?.assignedClassIds ?? []
    };

    if (isEditMode && teacherId) {
      updateTeacher(teacherId, teacherData);
      toast({ title: "Succès", description: "Enseignant modifié avec succès" });
    } else {
      addTeacher(teacherData);
      toast({ title: "Succès", description: "Enseignant ajouté avec succès" });
    }

    setIsDirty(false);
    onOpenChange(false);
  };

  const handleSubjectToggle = (id: string) => {
    setFormData(prev => ({
      ...prev,
      subjectIds: prev.subjectIds.includes(id)
        ? prev.subjectIds.filter(s => s !== id)
        : [...prev.subjectIds, id]
    }));
    setIsDirty(true);
  };

  const isValid = formData.firstName && formData.lastName && formData.phone && formData.email && formData.subjectIds.length > 0;

  return (
    <>
      <Dialog open={open && !showUnsaved} onOpenChange={(val) => { if (!val) handleClose(); }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isEditMode ? "Modifier l'Enseignant" : "Ajouter un Enseignant"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium">Prénom *</label>
                <input
                  required
                  className={`w-full border rounded-md p-2 text-sm ${errors.firstName ? 'border-red-400 bg-red-50' : ''}`}
                  value={formData.firstName}
                  onChange={e => set("firstName", e.target.value)}
                  maxLength={50}
                />
                {errors.firstName && <p className="text-xs text-red-500">{errors.firstName}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Nom *</label>
                <input
                  required
                  className={`w-full border rounded-md p-2 text-sm ${errors.lastName ? 'border-red-400 bg-red-50' : ''}`}
                  value={formData.lastName}
                  onChange={e => set("lastName", e.target.value)}
                  maxLength={50}
                />
                {errors.lastName && <p className="text-xs text-red-500">{errors.lastName}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Téléphone *</label>
                <input
                  required
                  placeholder="ex: 0612345678"
                  className={`w-full border rounded-md p-2 text-sm ${errors.phone ? 'border-red-400 bg-red-50' : ''}`}
                  value={formData.phone}
                  onChange={e => set("phone", e.target.value)}
                  maxLength={10}
                />
                {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Email *</label>
                <input
                  required
                  type="email"
                  className="w-full border rounded-md p-2 text-sm"
                  value={formData.email}
                  onChange={e => set("email", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Date de naissance</label>
                <input
                  type="date"
                  className="w-full border rounded-md p-2 text-sm"
                  value={formData.dateOfBirth}
                  onChange={e => set("dateOfBirth", e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Date d'embauche</label>
                <input
                  type="date"
                  className="w-full border rounded-md p-2 text-sm"
                  value={formData.hireDate}
                  onChange={e => set("hireDate", e.target.value)}
                />
              </div>
              <div className="space-y-1 col-span-2">
                <label className="text-sm font-medium">Adresse</label>
                <input
                  className="w-full border rounded-md p-2 text-sm"
                  value={formData.address}
                  onChange={e => set("address", e.target.value)}
                  maxLength={200}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Salaire (DZD)</label>
                <input
                  type="number"
                  min="0"
                  max="500000"
                  className="w-full border rounded-md p-2 text-sm"
                  value={formData.salary}
                  onChange={e => set("salary", e.target.value)}
                />
                <p className="text-xs text-slate-400">Maximum: 500 000 DZD</p>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Qualifications (séparées par des virgules)</label>
                <input
                  placeholder="Licence, Master..."
                  className="w-full border rounded-md p-2 text-sm"
                  value={formData.qualifications}
                  onChange={e => set("qualifications", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Matières enseignées *</label>
              <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-2">
                {subjects.map(s => (
                  <label key={s.id} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded border">
                    <input
                      type="checkbox"
                      checked={formData.subjectIds.includes(s.id)}
                      onChange={() => handleSubjectToggle(s.id)}
                    />
                    <div className="flex-1 text-sm font-medium">{s.name} ({s.level})</div>
                  </label>
                ))}
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>Annuler</Button>
              <Button type="submit" disabled={!isValid}>
                {isEditMode ? "Enregistrer les modifications" : "Enregistrer"}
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
