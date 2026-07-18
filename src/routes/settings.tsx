import { createFileRoute } from "@tanstack/react-router";
import Settings from "@/features/settings";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Paramètres — Tutoring SaaS" }] }),
  component: Settings,
});
