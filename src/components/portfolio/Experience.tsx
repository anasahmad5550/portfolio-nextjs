"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const LINE_EASE = [0.22, 1, 0.36, 1] as const;

const lineVariants = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1, ease: LINE_EASE },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.06 * i, duration: 0.45, ease: LINE_EASE },
  }),
};

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Teams, systems, and production outcomes."
          description="Senior ownership across Azure, microservices, and full-stack delivery."
        />

        <div className="relative">
          <motion.div
            aria-hidden
            className="absolute left-[7px] top-3 bottom-10 w-px bg-gradient-to-b from-[var(--accent)] via-white/25 to-transparent md:left-[11px]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={lineVariants}
          />

          <ul className="space-y-16">
            {portfolio.experiences.map((job, jobIndex) => (
              <li key={`${job.company}-${job.period}`} className="relative pl-10 md:pl-14">
                <span className="absolute left-[2px] top-2 flex size-5 items-center justify-center rounded-full border border-[var(--accent)]/60 bg-[#0f141d] md:left-[4px] md:size-6">
                  <span className="size-2 rounded-full bg-[var(--accent)] shadow-[0_0_14px_var(--accent)]" />
                </span>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: jobIndex * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--faint)]">
                    {job.period} · {job.location}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text)]">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-[var(--accent)]">{job.company}</p>
                  <ul className="mt-6 space-y-3 text-[var(--muted)]">
                    {job.highlights.map((bullet, i) => (
                      <motion.li
                        key={bullet}
                        className="flex gap-3 text-[15px] leading-relaxed md:text-base"
                        custom={i + jobIndex * 10}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-40px" }}
                        variants={itemVariants}
                      >
                        <span className="mt-2 shrink-0 size-1.5 rounded-full bg-[var(--accent)]/80" />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
