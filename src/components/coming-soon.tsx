import { Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export function ComingSoon({ title, kicker }: { title: string; kicker: string }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />
      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        <div className="h-16 w-16 rounded-2xl bg-card flex items-center justify-center ring-1 ring-primary/30">
          <Shield className="h-7 w-7 text-primary" />
        </div>
        <p className="mt-6 text-[10px] font-bold tracking-[0.3em] text-primary">{kicker}</p>
        <h1 className="mt-3 text-5xl md:text-6xl font-black tracking-tight">{title}</h1>
        <p className="mt-4 text-xs tracking-[0.25em] text-muted-foreground">
          MODULE_INITIALIZING // STAND_BY
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex items-center rounded-full border border-primary/40 px-8 py-3 text-xs font-bold tracking-[0.25em] text-primary hover:bg-primary/10"
        >
          RETURN_BASE
        </Link>
      </main>
    </div>
  );
}