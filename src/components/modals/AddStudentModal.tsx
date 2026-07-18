import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { UnsavedChangesDialog } from "../shared/UnsavedChangesDialog";
import type { Student } from "@/types";

interface AddStudentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** When provided the modal is in edit mode */
  studentId?: string;
  initialData?: Partial<Student>;
}

// Algerian phone format: 05/06/07 + 8 digits
const PHONE_REGEX = /^0[5-7]\d{8}$/;
// Name: letters (including accented), spaces, hyphens, apostrophes
const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/;

export function AddStudentModal({ open, onOpenChange, studentId, initialData }: AddStudentModalProps) {
  const { classes, parents, addStudent, updateStudent } = useApp();
  const { toast } = useToast();
  const isEditMode = !!studentId;

  const [isDirty, setIsDirty] = useState(false);
  const [showUnsaved, setShowUnsaved] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const defaultForm = {
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "male" as "male" | "female",
    phone: "",
    email: "",
    address: "",
    parentId: "",
    enrolledClassIds: [] as string[],
    newParent: false,
    parentFirstName: "",
    parentLastName: "",
    parentPhone: "",
    parentEmail: "",
    parentOccupation: ""
  };

  const [formData, setFormData] = useState(defaultForm);

  // Populate form when editing
  useEffect(() => {
    if (open && initialData) {
      setFormData({
        firstName: initialData.firstName ?? "",
        lastName: initialData.lastName ?? "",
        dateOfBirth: initialData.dateOfBirth ?? "",
        gender: initialData.gender ?? "male",
        phone: initialData.phone ?? "",
        email: initialData.email ?? "",
        address: initialData.address ?? "",
        parentId: initialData.parentId ?? "",
        enrolledClassIds: initialData.enrolledClassIds ?? [],
        newParent: false,
        parentFirstName: "",
        parentLastName: "",
        parentPhone: "",
        parentEmail: "",
        parentOccupation: ""
      });
      setIsDirty(false);
      setErrors({});
    } else if (open && !initialData) {
      setFormData(defaultForm);
      setIsDirty(false);
      setErrors({});
    }
  }, [open, studentId]);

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
    if (formData.phone && !PHONE_REGEX.test(formData.phone)) newErrors.phone = "Format: 0XXXXXXXXX (05, 06 ou 07)";
    if (formData.newParent) {
      if (formData.parentFirstName && !NAME_REGEX.test(formData.parentFirstName)) newErrors.parentFirstName = "Lettres uniquement";
      if (formData.parentLastName && !NAME_REGEX.test(formData.parentLastName)) newErrors.parentLastName = "Lettres uniquement";
      if (formData.parentPhone && !PHONE_REGEX.test(formData.parentPhone)) newErrors.parentPhone = "Format: 0XXXXXXXXX";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (isEditMode && studentId) {
      updateStudent(studentId, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
      });
      toast({ title: "Succès", description: "Étudiant modifié avec succès" });
    } else {
      addStudent(
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          dateOfBirth: formData.dateOfBirth,
          gender: formData.gender,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          parentId: formData.newParent ? "" : formData.parentId,
          enrolledClassIds: formData.enrolledClassIds,
          status: "active",
          notes: "",
        },
        formData.newParent ? {
          isNew: true,
          firstName: formData.parentFirstName,
          lastName: formData.parentLastName,
          phone: formData.parentPhone,
          email: formData.parentEmail,
          occupation: formData.parentOccupation,
        } : undefined
      );
      toast({ title: "Succès", description: "Étudiant ajouté avec succès" });
    }

    setIsDirty(false);
    onOpenChange(false);
  };

  const handleClassToggle = (id: string) => {
    setFormData(prev => ({
      ...prev,
      enrolledClassIds: prev.enrolledClassIds.includes(id)
        ? prev.enrolledClassIds.filter(c => c !== id)
        : [...prev.enrolledClassIds, id]
    }));
    setIsDirty(true);
  };

  const set = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
    if (errors[field]) setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
  };

  const isValid = formData.firstName && formData.lastName && formData.dateOfBirth &&
    (isEditMode || (formData.newParent ? (formData.parentFirstName && formData.parentLastName && formData.parentPhone) : formData.parentId));

  return (
    <>
      <Dialog open={open && !showUnsaved} onOpenChange={(val) => { if (!val) handleClose(); }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isEditMode ? "Modifier l'Étudiant" : "Ajouter un Étudiant"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-sm uppercase text-slate-500">Informations personnelles</h3>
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
                  <label className="text-sm font-medium">Date de naissance *</label>
                  <input
                    required
                    type="date"
                    className="w-full border rounded-md p-2 text-sm"
                    value={formData.dateOfBirth}
                    onChange={e => set("dateOfBirth", e.target.value)}
                    max={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Sexe *</label>
                  <div className="flex items-center gap-4 mt-2">
                    <label className="flex items-center gap-2 text-sm">
                      <input type="radio" name="gender" checked={formData.gender === 'male'} onChange={() => set("gender", 'male')} /> Garçon
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="radio" name="gender" checked={formData.gender === 'female'} onChange={() => set("gender", 'female')} /> Fille
                    </label>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Téléphone</label>
                  <input
                    placeholder="ex: 0612345678"
                    className={`w-full border rounded-md p-2 text-sm ${errors.phone ? 'border-red-400 bg-red-50' : ''}`}
                    value={formData.phone}
                    onChange={e => set("phone", e.target.value)}
                    maxLength={10}
                  />
                  {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Email</label>
                  <input
                    type="email"
                    className="w-full border rounded-md p-2 text-sm"
                    value={formData.email}
                    onChange={e => set("email", e.target.value)}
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
              </div>
            </div>

            {/* Parent section only shown in add mode */}
            {!isEditMode && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-sm uppercase text-slate-500">Informations du parent</h3>
                  <label className="flex items-center gap-2 text-sm text-blue-600">
                    <input type="checkbox" checked={formData.newParent} onChange={(e) => set("newParent", e.target.checked)} />
                    Nouveau parent
                  </label>
                </div>

                {!formData.newParent ? (
                  <div className="space-y-1">
                    <label className="text-sm font-medium">Sélectionner un parent existant *</label>
                    <select required={!formData.newParent} className="w-full border rounded-md p-2 text-sm" value={formData.parentId} onChange={e => set("parentId", e.target.value)}>
                      <option value="">Sélectionnez un parent</option>
                      {parents.map(p => (
                        <option key={p.id} value={p.id}>{p.firstName} {p.lastName} — {p.phone}</option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium">Prénom du parent *</label>
                      <input
                        required
                        className={`w-full border rounded-md p-2 text-sm ${errors.parentFirstName ? 'border-red-400 bg-red-50' : ''}`}
                        value={formData.parentFirstName}
                        onChange={e => set("parentFirstName", e.target.value)}
                        maxLength={50}
                      />
                      {errors.parentFirstName && <p className="text-xs text-red-500">{errors.parentFirstName}</p>}
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium">Nom du parent *</label>
                      <input
                        required
                        className={`w-full border rounded-md p-2 text-sm ${errors.parentLastName ? 'border-red-400 bg-red-50' : ''}`}
                        value={formData.parentLastName}
                        onChange={e => set("parentLastName", e.target.value)}
                        maxLength={50}
                      />
                      {errors.parentLastName && <p className="text-xs text-red-500">{errors.parentLastName}</p>}
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium">Téléphone *</label>
                      <input
                        required
                        placeholder="ex: 0612345678"
                        className={`w-full border rounded-md p-2 text-sm ${errors.parentPhone ? 'border-red-400 bg-red-50' : ''}`}
                        value={formData.parentPhone}
                        onChange={e => set("parentPhone", e.target.value)}
                        maxLength={10}
                      />
                      {errors.parentPhone && <p className="text-xs text-red-500">{errors.parentPhone}</p>}
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium">Email</label>
                      <input type="email" className="w-full border rounded-md p-2 text-sm" value={formData.parentEmail} onChange={e => set("parentEmail", e.target.value)} />
                    </div>
                    <div className="space-y-1 col-span-2">
                      <label className="text-sm font-medium">Profession</label>
                      <input className="w-full border rounded-md p-2 text-sm" value={formData.parentOccupation} onChange={e => set("parentOccupation", e.target.value)} maxLength={100} />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Classes section only shown in add mode */}
            {!isEditMode && (
              <div className="space-y-4">
                <h3 className="font-semibold text-sm uppercase text-slate-500">Classes (Optionnel)</h3>
                <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-2">
                  {classes.filter(c => c.status === 'active').map(c => {
                    const availableSeats = c.capacity - c.studentIds.length;
                    return (
                      <label key={c.id} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded border">
                        <input
                          type="checkbox"
                          checked={formData.enrolledClassIds.includes(c.id)}
                          onChange={() => handleClassToggle(c.id)}
                          disabled={availableSeats <= 0 && !formData.enrolledClassIds.includes(c.id)}
                        />
                        <div className="flex-1 text-sm font-medium">{c.name}</div>
                        <div className={`text-xs ${availableSeats <= 0 ? 'text-red-500' : 'text-slate-500'}`}>
                          {availableSeats} places libres
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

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
