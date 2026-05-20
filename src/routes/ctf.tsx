import { createFileRoute } from "@tanstack/react-router";
import { Shield, Search, Zap, ChevronDown } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/ctf")({
  head: () => ({ meta: [{ title: "Mission Database — cdCTF" }] }),
  component: CtfPage,
});

type Difficulty = "EASY" | "MEDIUM" | "HARD";
type Challenge = {
  title: string;
  category: string;
  difficulty: Difficulty;
  xp: number;
  breaches: number;
};

const CHALLENGES: Challenge[] = [
  { title: "DTMF", category: "FORENSICS", difficulty: "HARD", xp: 250, breaches: 2 },
  { title: "WORD", category: "OTHERS", difficulty: "MEDIUM", xp: 150, breaches: 1 },
  { title: "BASE32", category: "CRYPTO", difficulty: "EASY", xp: 100, breaches: 17 },
  { title: "HEXADECIMAL", category: "CRYPTO", difficulty: "EASY", xp: 100, breaches: 16 },
  { title: "BASE64", category: "CRYPTO", difficulty: "EASY", xp: 100, breaches: 15 },
  { title: "OCTAL", category: "CRYPTO", difficulty: "EASY", xp: 100, breaches: 21 },
  { title: "BINARY", category: "CRYPTO", difficulty: "EASY", xp: 100, breaches: 28 },
  { title: "ROT", category: "CRYPTO", difficulty: "EASY", xp: 100, breaches: 13 },
];

const diffStyle: Record<Difficulty, string> = {
  EASY: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/30",
  MEDIUM: "bg-amber-500/10 text-amber-400 ring-amber-500/30",
  HARD: "bg-orange-500/10 text-orange-400 ring-orange-500/30",
};

function CtfPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"ALL" | "DONE" | "OPEN">("ALL");
  const items = CHALLENGES.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="px-6 md:px-12 pb-24 max-w-7xl mx-auto">
        <div className="flex items-center gap-5 pt-6">
          <div className="h-14 w-14 rounded-xl bg-card flex items-center justify-center ring-1 ring-primary/30">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">MISSION_DATABASE</h1>
            <p className="mt-1 text-[11px] tracking-[0.25em] text-muted-foreground">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 mr-2 align-middle" />
              CONNECTION_ENCRYPTED // ACCESS_LEVEL: OPERATIVE
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-full border border-border bg-card/40 p-2 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH_CHALLENGES..."
              className="w-full bg-transparent pl-11 pr-4 py-2.5 text-sm tracking-[0.2em] placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
          <div className="flex gap-1 rounded-full bg-background/40 p-1">
            {(["ALL", "DONE", "OPEN"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`px-5 py-2 text-xs font-bold tracking-[0.2em] rounded-full transition ${
                  filter === k
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
          <SelectPill label="ALL" />
          <SelectPill label="ALL" />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((c) => (
            <article
              key={c.title}
              className="rounded-2xl border border-border bg-card/40 p-5 hover:border-primary/40 transition flex flex-col"
            >
              <div className="flex items-start justify-between">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] ring-1 ${diffStyle[c.difficulty]}`}>
                  {c.difficulty}
                </span>
                <div className="h-9 w-9 rounded-full bg-background/60 flex items-center justify-center ring-1 ring-border">
                  <Zap className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <p className="mt-10 text-[10px] font-bold tracking-[0.3em] text-primary">{c.category}</p>
              <h3 className="mt-1 text-xl font-black tracking-wide">{c.title}</h3>

              <div className="mt-8 pt-4 border-t border-border flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.25em] text-muted-foreground">XP_VALUE</p>
                  <p className="mt-1 text-2xl font-black">{c.xp}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-semibold tracking-[0.25em] text-muted-foreground">BREACHES</p>
                  <p className="mt-1 text-xs font-bold tracking-[0.2em]">{c.breaches} USERS</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

function SelectPill({ label }: { label: string }) {
  return (
    <button className="flex items-center justify-between gap-2 min-w-[140px] rounded-full bg-background/40 px-5 py-2 text-xs font-bold tracking-[0.2em] text-muted-foreground hover:text-foreground">
      {label} <ChevronDown className="h-3 w-3" />
    </button>
  );
}