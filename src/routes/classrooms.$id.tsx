import { createFileRoute } from "@tanstack/react-router";
import ClassroomDetail from "@/features/classroom-detail";

export const Route = createFileRoute("/classrooms/$id")({
  head: () => ({ meta: [{ title: "Fiche salle — Tutoring SaaS" }] }),
  component: ClassroomDetail,
});
