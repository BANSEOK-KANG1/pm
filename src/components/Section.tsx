"use client";

import { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  alt?: boolean;
};

export default function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
  alt = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`border-b border-border py-16 md:py-20 ${
        alt ? "bg-section-alt" : ""
      } ${className}`}
    >
      <div className="mx-auto max-w-3xl px-6">
        <header>
          <h2 className="text-xl font-bold tracking-tight md:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
              {subtitle}
            </p>
          )}
        </header>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
