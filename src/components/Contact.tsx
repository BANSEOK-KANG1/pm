"use client";

import { profile, education } from "@/data/profile";
import Section from "./Section";

type Props = { alt?: boolean };

export default function Contact({ alt }: Props) {
  return (
    <Section
      id="contact"
      title="Education & Goals"
      subtitle="학력과 지향하는 PM 역할"
      alt={alt}
    >
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold">Education</h3>
          {education.map((edu) => (
            <div key={edu.school} className="mt-4 text-sm">
              <p className="font-medium">{edu.school}</p>
              <p className="text-muted">{edu.degree}</p>
              <p className="text-xs text-muted">{edu.period}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-sm font-semibold">지원 · 관심 포지션</h3>
          <p className="mt-4 text-sm text-muted">
            {profile.targetRoles.join(" · ")}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            퍼포먼스에서 배운 전환 감각과 PM의 문제 정의를 한 사람 안에서
            이어갑니다. 클릭을 넘어, 경험과 지표가 바뀌는 지점을 찾는
            Problem Solver / Associate PM 역할에 관심이 있습니다.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 inline-block text-sm font-medium text-accent hover:underline"
          >
            {profile.email}
          </a>
          {profile.showPhone && (
            <a
              href={`tel:${profile.phone.replace(/-/g, "")}`}
              className="mt-2 block text-sm text-muted hover:text-foreground hover:underline"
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
    <footer className="py-8">
      <div className="mx-auto max-w-3xl px-6 text-center text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {profile.nameKo}. Problem Solver 지향 PM
          Portfolio.
        </p>
      </div>
    </footer>
  );
}
