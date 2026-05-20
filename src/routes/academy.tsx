import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/academy")({
  head: () => ({ meta: [{ title: "Academy — cdCTF" }] }),
  component: () => <ComingSoon kicker="ACADEMY" title="TRAINING_GROUNDS" />,
});