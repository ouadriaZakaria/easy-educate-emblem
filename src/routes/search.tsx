import { createFileRoute } from "@tanstack/react-router";
import Search from "@/features/search";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [{ title: "Recherche — Tutoring SaaS" }] }),
  component: Search,
});
