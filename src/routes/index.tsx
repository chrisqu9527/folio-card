import { createFileRoute } from "@tanstack/react-router";
import { ViralCoverHome } from "@/components/studio/viral-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "FOLIO 爆款封面 · 不会设计也能做出让人想点的封面" }],
  }),
  component: ViralCoverHome,
});
