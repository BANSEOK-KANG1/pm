"use client";

import { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  alt?: boolean;
  wide?: boolean;
};

export default function Section({
  id,
  title,
  subtitle,
  eyebrow,
  children,
  className = "",
  alt = false,
  wide = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`border-b border-border py-16 md:py-24 ${
        alt ? "bg-section-alt" : ""
      } ${className}`}
    >
      <div
        className={`mx-auto px-6 ${wide ? "max-w-5xl" : "max-w-3xl"}`}
      >
        <header>
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {eyebrow}
            </p>
          )}
          <div className="flex items-start gap-4">
            <span className="section-accent-bar mt-1" aria-hidden />
            <div>
              <h2 className="text-xl font-bold tracking-tight md:text-2xl lg:text-[1.75rem]">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </header>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
