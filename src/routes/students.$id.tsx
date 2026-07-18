import { createFileRoute } from "@tanstack/react-router";
import StudentDetail from "@/features/students/student-detail";

export const Route = createFileRoute("/students/$id")({
  head: () => ({ meta: [{ title: "Fiche étudiant — Tutoring SaaS" }] }),
  component: StudentDetail,
});
