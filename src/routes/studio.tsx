import { createFileRoute } from "@tanstack/react-router";
import { CoverStudio } from "@/components/studio/cover-studio";
import { FONT_CSS_HREF } from "@/lib/studio/fonts";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [{ title: "FOLIO 封面工坊 · 公众号 / 小红书 / B站封面" }],
    links: [{ rel: "stylesheet", href: FONT_CSS_HREF }],
  }),
  component: CoverStudio,
});
