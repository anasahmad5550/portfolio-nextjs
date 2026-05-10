"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Impact across enterprise domains."
          description="Selected platforms where architecture, integrations, and delivery came together."
        />

        <div className="grid gap-10 md:grid-cols-2">
          {portfolio.projects.map((project, pi) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-48px" }}
              transition={{
                duration: 0.55,
                delay: pi * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#101520]"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/20 to-transparent" />
              </div>
              <div className="relative p-8">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text)] md:text-2xl">
                  {project.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)] md:text-base">
                  {project.summary}
                </p>
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute bottom-8 right-8 size-20 rounded-full bg-[var(--accent)]/15 blur-xl transition group-hover:bg-[var(--accent)]/25"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
