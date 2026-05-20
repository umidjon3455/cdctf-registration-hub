import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <Link
        to="/register"
        className="rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground hover:opacity-90"
      >
        Go to Register
      </Link>
    </div>
  );
}
