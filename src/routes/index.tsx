import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/features/dashboard";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Tableau de bord — Tutoring SaaS" }] }),
  component: Dashboard,
});
