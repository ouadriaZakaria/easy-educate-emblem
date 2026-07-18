import { createFileRoute } from "@tanstack/react-router";
import Payments from "@/features/payments";

export const Route = createFileRoute("/payments")({
  head: () => ({ meta: [{ title: "Paiements — Tutoring SaaS" }] }),
  component: Payments,
});
