import { createFileRoute } from "@tanstack/react-router";
import TeacherDetail from "@/features/teachers/teacher-detail";

export const Route = createFileRoute("/teachers/$id")({
  head: () => ({ meta: [{ title: "Fiche enseignant — Tutoring SaaS" }] }),
  component: TeacherDetail,
});
