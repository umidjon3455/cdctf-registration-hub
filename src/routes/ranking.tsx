import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/ranking")({
  head: () => ({ meta: [{ title: "Ranking — cdCTF" }] }),
  component: () => <ComingSoon kicker="RANKING" title="GLOBAL_GRID" />,
});