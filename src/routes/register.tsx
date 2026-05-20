import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create account — cdCTF" },
      { name: "description", content: "Join the cdCTF community." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const [form, setForm] = useState({ nickname: "", email: "", password: "" });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 flex items-start justify-center pt-20 px-4">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center text-center">
            <div className="h-14 w-14 rounded-xl bg-card flex items-center justify-center ring-1 ring-primary/20">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h1 className="mt-5 text-2xl font-bold">Create account</h1>
            <p className="mt-1 text-sm text-muted-foreground">Join the cdCTF community</p>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); }}
            className="mt-8 rounded-2xl border border-border bg-card/60 p-6 space-y-4"
          >
            <Field label="Nickname" placeholder="hacker_name"
              value={form.nickname} onChange={(v) => setForm({ ...form, nickname: v })} />
            <Field label="Email" type="email" placeholder="you@example.com"
              value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
            <Field label="Password" type="password" placeholder="••••••••"
              value={form.password} onChange={(v) => setForm({ ...form, password: v })} />

            <button
              type="submit"
              className="w-full rounded-md bg-primary py-2.5 font-semibold text-primary-foreground hover:opacity-90 transition"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline">Sign in</Link>
          </p>
        </div>
      </main>
    </div>
  );
}

function Field({
  label, value, onChange, type = "text", placeholder,
}: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md bg-input/60 border border-border px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
      />
    </div>
  );
}