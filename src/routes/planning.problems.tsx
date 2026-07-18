import { createFileRoute } from "@tanstack/react-router";
import ProblemIdentification from "@/features/problem-identification";

export const Route = createFileRoute("/planning/problems")({
  head: () => ({ meta: [{ title: "Identification des problèmes — Tutoring SaaS" }] }),
  component: ProblemIdentification,
});
