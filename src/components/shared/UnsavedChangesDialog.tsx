import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface UnsavedChangesDialogProps {
  open: boolean;
  onContinue: () => void;
  onDiscard: () => void;
}

export function UnsavedChangesDialog({ open, onContinue, onDiscard }: UnsavedChangesDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(val) => !val && onContinue()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Modifications non enregistrées</DialogTitle>
          <DialogDescription>
            Vous avez des modifications non enregistrées. Voulez-vous vraiment annuler ?
            Toutes les données saisies seront perdues.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4 gap-2">
          <Button variant="outline" onClick={onContinue}>
            Continuer la saisie
          </Button>
          <Button variant="destructive" onClick={onDiscard}>
            Ignorer les modifications
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
