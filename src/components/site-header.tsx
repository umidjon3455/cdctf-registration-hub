import { Link } from "@tanstack/react-router";
import { Shield, ChevronDown, Sun } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between px-6 md:px-10 py-5">
      <Link to="/" className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/40 to-purple-500/40 flex items-center justify-center ring-1 ring-primary/30">
          <Shield className="h-5 w-5 text-primary" />
        </div>
        <span className="text-xl font-bold tracking-tight">
          <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">cd</span>
          <span>CTF</span>
        </span>
      </Link>

      <nav className="hidden md:flex items-center gap-8 rounded-full border border-border bg-card/40 px-8 py-3 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
        <Link to="/ctf" activeProps={{ className: "text-primary" }} className="hover:text-foreground">CTF</Link>
        <Link to="/academy" activeProps={{ className: "text-primary" }} className="hover:text-foreground">ACADEMY</Link>
        <Link to="/ranking" activeProps={{ className: "text-primary" }} className="hover:text-foreground">RANKING</Link>
        <Link to="/events" activeProps={{ className: "text-primary" }} className="hover:text-foreground">EVENTS</Link>
      </nav>

      <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
        <button className="hidden sm:flex items-center gap-1 hover:text-foreground">
          EN <ChevronDown className="h-3 w-3" />
        </button>
        <span className="hidden sm:inline text-border">|</span>
        <button className="hidden sm:block hover:text-foreground"><Sun className="h-4 w-4" /></button>
        <Link to="/login" className="hover:text-foreground">LOGIN</Link>
        <Link to="/register" className="rounded-full bg-primary px-6 py-2.5 text-primary-foreground shadow-[0_0_30px_-5px] shadow-primary/60">
          JOIN
        </Link>
      </div>
    </header>
  );
}