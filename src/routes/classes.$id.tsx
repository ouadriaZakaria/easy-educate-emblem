import { createFileRoute } from "@tanstack/react-router";
import ClassDetail from "@/features/classes/class-detail";

export const Route = createFileRoute("/classes/$id")({
  head: () => ({ meta: [{ title: "Fiche classe — Tutoring SaaS" }] }),
  component: ClassDetail,
});
