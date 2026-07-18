import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "success" | "warning" | "error" | "info" | "muted";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const s = status.toLowerCase();
  
  let variant: BadgeVariant = "default";
  let label = status;

  switch (s) {
    case "active":
    case "available":
    case "paid":
    case "present":
      variant = "success";
      label = s === "paid" ? "Payé" : s === "present" ? "Présent" : s === "available" ? "Disponible" : "Actif";
      break;
    case "partial":
    case "pending":
    case "late":
    case "maintenance":
    case "occupied":
      variant = "warning";
      label = s === "partial" ? "Partiel" : s === "pending" ? "En attente" : s === "late" ? "En retard" : s === "occupied" ? "Occupée" : "Maintenance";
      break;
    case "overdue":
    case "absent":
    case "critical":
    case "high":
      variant = "error";
      label = s === "overdue" ? "En retard" : s === "absent" ? "Absent" : s === "critical" ? "Critique" : s === "high" ? "Élevé" : status;
      break;
    case "archived":
    case "inactive":
    case "finished":
    case "excused":
      variant = "muted";
      label = s === "archived" ? "Archivé" : s === "inactive" ? "Inactif" : s === "finished" ? "Terminé" : s === "excused" ? "Excusé" : status;
      break;
    case "upcoming":
      variant = "info";
      label = "À venir";
      break;
  }

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
      {
        "bg-green-50 text-green-700 border-green-200": variant === "success",
        "bg-yellow-50 text-yellow-700 border-yellow-200": variant === "warning",
        "bg-red-50 text-red-700 border-red-200": variant === "error",
        "bg-blue-50 text-blue-700 border-blue-200": variant === "info",
        "bg-slate-100 text-slate-600 border-slate-200": variant === "muted",
        "bg-slate-50 text-slate-700 border-slate-200": variant === "default",
      },
      className
    )}>
      {label}
    </span>
  );
}