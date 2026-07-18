import { createFileRoute } from "@tanstack/react-router";
import TeachersList from "@/features/teachers/teachers-list";

export const Route = createFileRoute("/teachers/")({
  head: () => ({ meta: [{ title: "Enseignants — Tutoring SaaS" }] }),
  component: TeachersList,
});
