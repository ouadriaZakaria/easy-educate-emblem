import { createFileRoute } from "@tanstack/react-router";
import Schedule from "@/features/schedule";

export const Route = createFileRoute("/schedule")({
  head: () => ({ meta: [{ title: "Emploi du temps — Tutoring SaaS" }] }),
  component: Schedule,
});
