import Link from "next/link";
import React from "react";

const SECTIONS = [
  { num: "01", label: "About", href: "#about" },
  { num: "02", label: "Modelomics", href: "#modelomics" },
  { num: "03", label: "Experience", href: "#experience" },
  { num: "04", label: "Skills", href: "#skills" },
  { num: "05", label: "Projects", href: "#projects" },
  { num: "06", label: "Insights", href: "#insights" },
  { num: "07", label: "Contact", href: "#contact" },
  { num: "08", label: "Aura", href: "#aura" },
];

export default function PortfolioRail() {
  return (
    <aside className="pf-rail" aria-label="Section index">
      <p className="text-[0.58rem] uppercase tracking-[0.4em] text-[color:var(--page-muted)]">
        Index
      </p>
      <nav className="pf-rail-list">
        {SECTIONS.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="pf-rail-link"
          >
            <span className="pf-rail-num">{section.num}</span>
            <span>{section.label}</span>
          </Link>
        ))}
      </nav>
      <Link
        href="/aura"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-[color:var(--border-subtle)] px-3.5 py-2 text-[0.62rem] uppercase tracking-[0.24em] text-[color:var(--page-fg)] transition hover:border-[#6f9f98]"
      >
        Aura
      </Link>
    </aside>
  );
}
