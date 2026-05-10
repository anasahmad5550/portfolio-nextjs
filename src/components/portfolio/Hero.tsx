"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden px-6 pb-24 pt-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={portfolio.heroBackdrop}
          alt=""
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(52,211,153,0.12),transparent_55%),linear-gradient(to_bottom,#0a0e17_0%,#0a0e17ee_48%,#0a0e17_100%)]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-sm font-medium uppercase tracking-[0.28em] text-[var(--accent)]"
          >
            {portfolio.title}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-[family-name:var(--font-display)] mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] md:text-6xl xl:text-[3.65rem]"
          >
            {portfolio.name.split(" ").map((word, i) => (
              <motion.span
                key={word}
                className="mr-[0.2em] inline-block"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.12 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)] md:text-xl"
          >
            {portfolio.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#04120d] shadow-[0_16px_40px_-12px_rgba(52,211,153,0.55)] transition-transform hover:-translate-y-0.5"
            >
              View work
            </Link>
            <Link
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-[var(--text)] backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              GitHub
            </Link>
            <Link
              href={portfolio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:bg-white/[0.07]"
            >
              LinkedIn
            </Link>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-14 grid gap-6 text-sm text-[var(--muted)] sm:grid-cols-3"
          >
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--faint)]">Location</dt>
              <dd className="mt-1 text-[var(--text)]">{portfolio.location}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--faint)]">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${portfolio.email}`}
                  className="text-[var(--accent)] underline-offset-4 hover:underline"
                >
                  {portfolio.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--faint)]">Phone</dt>
              <dd className="mt-1 text-[var(--text)]">{portfolio.phone}</dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative aspect-square max-h-[440px]"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-400/25 via-cyan-500/10 to-transparent blur-2xl" />
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/15 bg-[#121826] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]">
              <Image
                src={portfolio.profileImage}
                alt={portfolio.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 88vw, 420px"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0e17]/40 via-transparent to-transparent" />
            </div>

            <motion.div
              className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-white/12 bg-[#121826]/90 px-4 py-3 text-xs text-[var(--muted)] shadow-xl backdrop-blur-md md:block"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.5 }}
            >
              <span className="font-semibold text-[var(--text)]">Shipping quality</span>
              <span className="mx-2 text-[var(--faint)]">•</span>
              Microservices · Azure · .NET
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
