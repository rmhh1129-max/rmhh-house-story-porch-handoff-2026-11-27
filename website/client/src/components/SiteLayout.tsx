import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, PawPrint, ShieldCheck } from "lucide-react";
import { useState } from "react";

const nav = [
  ["/", "Home"],
  ["/books", "Books"],
  ["/engines", "Engines"],
  ["/archive", "Archive"],
  ["/sessions", "Sessions"],
  ["/about", "About"],
];

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <div className="site-shell">
      <header className="site-header">
        <Link href="/" className="site-brand" onClick={() => setOpen(false)}>
          <span className="site-mark"><PawPrint size={17} strokeWidth={2.4} /><span>RMHH</span></span>
          <span><small>Reverend Matthew</small><strong>Homeless Homie</strong></span>
        </Link>
        <button className="nav-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}><Menu size={21} /></button>
        <nav className={`site-nav ${open ? "is-open" : ""}`}>
          {nav.map(([href, label]) => <Link key={href} href={href} className={location === href ? "active" : ""} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link href="/workbench" className="nav-tool" onClick={() => setOpen(false)}>Open the House <ArrowUpRight size={14} /></Link>
        </nav>
      </header>
      <div className="site-boundary"><ShieldCheck size={15} /> Public story / source-aware archive / no invented status</div>
      {children}
      <footer className="site-footer">
        <div><span className="footer-wordmark">RMHH</span><span>A living archive of Reverend Matthew Homeless Homie &amp; Cleopatra.</span></div>
        <div><span>Source before interpretation.</span><span>Love through action.</span><Link href="/contact">Contact <ArrowUpRight size={12} /></Link></div>
      </footer>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return <div className="section-title"><p className="eyebrow copper">{eyebrow}</p><h1>{title}</h1>{intro && <p className="section-intro">{intro}</p>}</div>;
}

export function StatusTag({ children, tone = "draft" }: { children: React.ReactNode; tone?: "draft" | "live" | "retired" }) {
  return <span className={`status-tag ${tone}`}><i />{children}</span>;
}
