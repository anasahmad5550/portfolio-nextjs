"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Breadth across the stack."
          description="Languages, frameworks, cloud, and delivery tooling you can rely on in production."
        />

        <div className="grid gap-10 md:grid-cols-2 lg:gap-14">
          {portfolio.skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: gi * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-3xl border border-white/[0.08] bg-[#101520]/80 p-6 md:p-8"
            >
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text)]">
                {group.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: gi * 0.05 + si * 0.03,
                      type: "spring",
                      stiffness: 380,
                      damping: 24,
                    }}
                    whileHover={{ y: -2 }}
                    className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-sm text-[var(--muted)]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
