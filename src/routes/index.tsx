import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Zap, Target, Cpu, Trophy } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "cdCTF — Next gen cyber security challenges" },
      { name: "description", content: "Rewiring the future of offensive operations." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="px-6 md:px-10 pb-24">
        <section className="flex flex-col items-center text-center pt-16">
          <div className="h-20 w-20 rounded-2xl bg-card flex items-center justify-center ring-1 ring-primary/30">
            <Shield className="h-9 w-9 text-primary" />
          </div>

          <h1 className="mt-10 text-[7rem] md:text-[10rem] leading-none font-black tracking-tight">
            <span className="bg-gradient-to-r from-primary via-purple-400 to-primary bg-clip-text text-transparent">cd</span>
            <span className="text-muted/40">CTF</span>
          </h1>

          <p className="mt-8 max-w-2xl text-xs md:text-sm tracking-[0.25em] text-muted-foreground uppercase leading-relaxed">
            The next generation of cyber security challenges.<br />
            Rewiring the future of offensive operations.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-bold tracking-[0.2em] text-primary-foreground shadow-[0_0_40px_-5px] shadow-primary/70"
            >
              <Zap className="h-4 w-4" /> INITIATE_PROTOCOL
            </Link>
            <Link
              to="/ctf"
              className="inline-flex items-center justify-center rounded-full border border-primary/40 px-8 py-3.5 text-sm font-bold tracking-[0.2em] text-primary hover:bg-primary/10"
            >
              EXPLORE_MISSIONS
            </Link>
          </div>
        </section>

        <section className="mt-32 grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          <FeatureCard
            icon={<Target className="h-6 w-6 text-primary" />}
            kicker="MISSIONS"
            title="Real-world challenges"
            desc="Crypto, forensics, reversing, web. Every challenge is a live operation."
          />
          <FeatureCard
            icon={<Cpu className="h-6 w-6 text-primary" />}
            kicker="ACADEMY"
            title="Train your edge"
            desc="Structured tracks from operative to elite. Skill nodes unlocked by XP."
          />
          <FeatureCard
            icon={<Trophy className="h-6 w-6 text-primary" />}
            kicker="RANKING"
            title="Climb the grid"
            desc="Global leaderboard. Solve faster, breach harder, rise higher."
          />
        </section>
      </main>
    </div>
  );
}

function FeatureCard({
  icon, kicker, title, desc,
}: { icon: React.ReactNode; kicker: string; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card/40 p-6 hover:border-primary/40 transition">
      <div className="h-12 w-12 rounded-xl bg-background/60 flex items-center justify-center ring-1 ring-primary/20">
        {icon}
      </div>
      <p className="mt-5 text-[10px] font-semibold tracking-[0.3em] text-primary">{kicker}</p>
      <h3 className="mt-2 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}
