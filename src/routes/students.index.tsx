import { createFileRoute } from "@tanstack/react-router";
import StudentsList from "@/features/students/students-list";

export const Route = createFileRoute("/students/")({
  head: () => ({ meta: [{ title: "Étudiants — Tutoring SaaS" }] }),
  component: StudentsList,
});
