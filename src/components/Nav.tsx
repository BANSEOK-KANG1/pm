"use client";

import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { assetPath } from "@/lib/paths";

const navLinks = [
  { href: assetPath("/#intro"), label: "Intro" },
  { href: assetPath("/#build"), label: "Build" },
  { href: assetPath("/#thinking"), label: "Thinking" },
  { href: assetPath("/#fit"), label: "Fit" },
  { href: assetPath("/work/"), label: "Work" },
  { href: assetPath("/#ai"), label: "AI" },
  { href: assetPath("/#skills"), label: "Skills" },
  { href: assetPath("/#contact"), label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-[family-name:var(--font-metric)] text-sm font-semibold tracking-tight">
            KB
          </span>
          <span className="text-sm font-semibold tracking-tight">강반석</span>
          <span className="desk-label !normal-case !tracking-[0.08em]">PM</span>
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-2.5 py-1.5 font-[family-name:var(--font-metric)] text-[11px] uppercase tracking-[0.08em] text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-label="메뉴"
            className="flex h-8 w-8 items-center justify-center border border-border bg-card"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-6 py-3 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 font-[family-name:var(--font-metric)] text-xs uppercase tracking-[0.1em] text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
