"use client";

import { portfolio } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="scroll-mt-28 px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Profile" title="Engineering with clarity and scale." />
        <Reveal>
          <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.06] to-transparent p-8 md:p-10">
            <p className="max-w-3xl text-lg leading-relaxed text-[var(--muted)]">{portfolio.bio}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
