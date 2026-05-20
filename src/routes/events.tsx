import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Events — cdCTF" }] }),
  component: () => <ComingSoon kicker="EVENTS" title="OPS_CALENDAR" />,
});