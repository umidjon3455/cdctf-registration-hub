import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, User, Lock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Authenticate — cdCTF" }] }),
  component: LoginPage,
});

function LoginPage() {
  const [form, setForm] = useState({ id: "", key: "" });
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />
      <main className="flex-1 flex flex-col items-center pt-16 px-4">
        <div className="h-14 w-14 rounded-xl bg-card flex items-center justify-center ring-1 ring-primary/30">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <h1 className="mt-5 text-4xl font-black tracking-tight">AUTHENTICATE</h1>
        <p className="mt-2 text-xs tracking-[0.25em] text-muted-foreground">
          SECURE_GATEWAY_01 // ACCESS REQUIRED
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-10 w-full max-w-md rounded-2xl border border-border bg-card/40 p-6 space-y-5"
        >
          <div>
            <label className="block text-[10px] font-bold tracking-[0.25em] text-muted-foreground mb-2">
              OPERATIVE_ID
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={form.id}
                onChange={(e) => setForm({ ...form, id: e.target.value })}
                placeholder="your_nickname"
                className="w-full rounded-md bg-input/60 border border-border pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-[10px] font-bold tracking-[0.25em] text-muted-foreground">
                ACCESS_KEY
              </label>
              <a href="#" className="text-[10px] font-bold tracking-[0.25em] text-primary hover:underline">
                LOST_KEY?
              </a>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="password"
                value={form.key}
                onChange={(e) => setForm({ ...form, key: e.target.value })}
                placeholder="••••••••"
                className="w-full rounded-md bg-input/60 border border-border pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-md bg-primary py-3 text-sm font-bold tracking-[0.2em] text-primary-foreground hover:opacity-90 shadow-[0_0_30px_-5px] shadow-primary/60"
          >
            SIGN_IN <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-xs tracking-[0.2em] text-muted-foreground">
          NEW_OPERATIVE?{" "}
          <Link to="/register" className="text-primary hover:underline">ENLIST_NOW</Link>
        </p>
      </main>
    </div>
  );
}