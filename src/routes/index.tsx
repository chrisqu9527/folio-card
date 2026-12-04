import { createFileRoute } from "@tanstack/react-router";
import { ViralCoverHome } from "@/components/studio/viral-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "FOLIO 爆款封面 · 基于 217 条百万播放实证的多平台封面工坊" }],
  }),
  component: ViralCoverHome,
});
