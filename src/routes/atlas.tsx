import { createFileRoute } from "@tanstack/react-router";
import { Atlas } from "@/components/atlas";

export const Route = createFileRoute("/atlas")({
  head: () => ({
    meta: [{ title: "FOLIO 画风编号库 · 583+ 视觉风格参考" }],
  }),
  component: Atlas,
});
