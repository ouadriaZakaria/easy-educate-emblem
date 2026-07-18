import { createFileRoute } from "@tanstack/react-router";
import ClassesList from "@/features/classes/classes-list";

export const Route = createFileRoute("/classes/")({
  head: () => ({ meta: [{ title: "Classes — Tutoring SaaS" }] }),
  component: ClassesList,
});
