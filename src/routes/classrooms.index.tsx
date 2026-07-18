import { createFileRoute } from "@tanstack/react-router";
import Classrooms from "@/features/classrooms";

export const Route = createFileRoute("/classrooms/")({
  head: () => ({ meta: [{ title: "Salles — Tutoring SaaS" }] }),
  component: Classrooms,
});
