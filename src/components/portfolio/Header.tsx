"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
  });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background,border-color,backdrop-filter] duration-300 ${
        scrolled || mobileOpen
          ? "border-white/12 bg-[#0a0e17]/90 backdrop-blur-xl"
          : "border-transparent bg-[#0a0e17]/40 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:h-16">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <Link
            href="#"
            className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight text-[var(--text)]"
            onClick={() => setMobileOpen(false)}
          >
            AA<span className="text-[var(--accent)]">.</span>
          </Link>
        </motion.div>
        <ul className="hidden items-center gap-8 text-sm text-[var(--muted)] md:flex">
          {links.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.35 }}
            >
              <Link href={link.href} className="transition-colors hover:text-[var(--text)]">
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex items-center gap-3"
        >
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex size-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="h-0.5 w-5 rounded-full bg-[var(--text)]"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="h-0.5 w-5 rounded-full bg-[var(--text)]"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="h-0.5 w-5 rounded-full bg-[var(--text)]"
            />
          </button>
          <Link
            href="#contact"
            className="inline-flex rounded-full bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-[#04120d] shadow-[0_0_24px_rgba(52,211,153,0.35)] transition-transform hover:scale-[1.02] active:scale-[0.98] md:px-4 md:text-sm"
            onClick={() => setMobileOpen(false)}
          >
            Let&apos;s talk
          </Link>
        </motion.div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="border-t border-white/10 md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-5 text-[var(--muted)]">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    className="block rounded-xl px-3 py-3 text-base transition-colors hover:bg-white/5 hover:text-[var(--text)]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
