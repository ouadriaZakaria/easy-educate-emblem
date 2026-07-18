import { createFileRoute } from "@tanstack/react-router";
import Exams from "@/features/exams";

export const Route = createFileRoute("/exams")({
  head: () => ({ meta: [{ title: "Examens — Tutoring SaaS" }] }),
  component: Exams,
});
