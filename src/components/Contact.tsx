"use client";

import { profile, education } from "@/data/profile";
import Section from "./Section";

type Props = { alt?: boolean };

export default function Contact({ alt }: Props) {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Education & Goals"
      subtitle="학력과 지향하는 PM 역할"
      alt={alt}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card-elevated rounded-2xl p-6">
          <h3 className="text-sm font-semibold">Education</h3>
          {education.map((edu) => (
            <div
              key={edu.school}
              className="mt-4 border-l-2 border-accent pl-4 text-sm"
            >
              <p className="font-semibold">{edu.school}</p>
              <p className="text-muted">{edu.degree}</p>
              <p className="text-xs text-muted">{edu.period}</p>
            </div>
          ))}
        </div>

        <div className="card-elevated rounded-2xl bg-gradient-to-br from-accent/5 to-violet-500/5 p-6">
          <h3 className="text-sm font-semibold">지원 · 관심 포지션</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.targetRoles.map((role) => (
              <span key={role} className="pill border-accent/20 bg-card text-xs">
                {role}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            퍼포먼스에서 배운 전환 감각과 PM의 문제 정의를 한 사람 안에서
            이어갑니다. 클릭을 넘어, 경험과 지표가 바뀌는 지점을 찾는
            Problem Solver / Associate PM 역할에 관심이 있습니다.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 hover:bg-accent/90"
          >
            {profile.email}
          </a>
          {profile.showPhone && (
            <a
              href={`tel:${profile.phone.replace(/-/g, "")}`}
              className="mt-3 block text-sm text-muted hover:text-foreground hover:underline"
            >
              {profile.phone}
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-section-alt py-10">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-sm font-medium text-foreground">
          {profile.nameKo} · Problem Solver PM
        </p>
        <p className="mt-1 text-xs text-muted">
          © {new Date().getFullYear()} Built with Next.js ·{" "}
          <a
            href="https://banseok-kang1.github.io/pm/"
            className="text-accent hover:underline"
          >
            banseok-kang1.github.io/pm
          </a>
        </p>
      </div>
    </footer>
  );
}
