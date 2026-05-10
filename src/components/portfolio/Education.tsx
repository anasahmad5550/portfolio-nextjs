"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const row = portfolio.education[0];
  if (!row) return null;

  return (
    <section id="education" className="scroll-mt-28 px-6 pb-24 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Education" title="Formal foundation in IT." />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/[0.08] bg-gradient-to-r from-emerald-500/10 via-transparent to-cyan-500/5 p-8 md:flex md:items-start md:justify-between md:p-10"
        >
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text)] md:text-2xl">
              {row.degree}
            </h3>
            <p className="mt-2 text-[var(--accent)]">{row.school}</p>
          </div>
          <p className="mt-6 text-sm text-[var(--muted)] md:mt-0 md:text-right">
            {row.period}
            <br />
            {row.location}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
