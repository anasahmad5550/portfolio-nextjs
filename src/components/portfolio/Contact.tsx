"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

function whatsAppHrefFromPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length ? `https://wa.me/${digits}` : "#";
}

const iconCls = "size-[1.125rem] shrink-0";

function IconMail() {
  return (
    <svg className={iconCls} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg className={iconCls} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg className={iconCls} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.463 2 11.98c0 4.427 2.865 8.173 6.839 9.497.5.089.682-.218.682-.484 0-.238-.009-.866-.015-1.696-2.782.603-3.369-1.344-3.369-1.344-.454-1.152-1.11-1.461-1.11-1.461-.907-.617.069-.606.069-.606 1.004.069 1.532 1.031 1.532 1.031.892 1.527 2.342 1.087 2.911.831.092-.643.348-1.087.634-1.337-2.221-.251-4.557-1.117-4.557-4.958 0-1.095.39-1.989 1.028-2.689-.097-.246-.446-1.236.097-2.574 0 0 .838-.267 2.744 1.026A9.57 9.57 0 0 1 12 7.069c.85 0 1.706.086 2.504.259 1.906-1.293 2.743-1.026 2.743-1.026.547 1.337.205 2.324.098 2.574.642.698 1.027 1.594 1.027 2.689 0 3.849-2.337 4.704-4.561 4.958.362.389.834.917.834 1.734 0 1.274-.014 2.297-.014 2.599 0 .254.173.579.682.478C21.139 20.157 22 16.41 22 11.982 22 6.463 17.523 2 12 2Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg className={iconCls} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.372a9.86 9.86 0 0 1-1.511-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-sm font-medium text-[var(--text)] hover:bg-white/10";

export function Contact() {
  const whatsappHref = whatsAppHrefFromPhone(portfolio.phone);

  return (
    <section id="contact" className="scroll-mt-28 px-6 pb-28 pt-8 md:pb-36">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[2rem] border border-white/[0.1] bg-gradient-to-br from-emerald-500/15 via-[#121826] to-cyan-500/10 p-10 md:p-14"
        >
          <SectionHeading
            eyebrow="Contact"
            title={`Let’s build something dependable, ${portfolio.name.split(" ")[0]}-style.`}
            description="Open to senior engineering roles and high-trust collaborations. Prefer async intro by email."
          />

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link
              href={`mailto:${portfolio.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-8 py-3.5 text-sm font-semibold text-[#04120d] shadow-[0_16px_48px_-12px_rgba(52,211,153,0.5)] transition-transform hover:-translate-y-0.5"
            >
              <IconMail />
              Email
            </Link>
            <Link
              href={portfolio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={btnGhost}
            >
              <IconLinkedIn />
              LinkedIn
            </Link>
            <Link
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              className={btnGhost}
            >
              <IconGitHub />
              GitHub
            </Link>
            <Link
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={btnGhost}
            >
              <IconWhatsApp />
              <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                <span>WhatsApp</span>
                <span className="text-[var(--muted)]">· {portfolio.phone}</span>
              </span>
            </Link>
          </div>
        </motion.div>

        <p className="mt-16 text-center text-xs text-[var(--faint)]">
          © {new Date().getFullYear()} {portfolio.name}. Crafted with Next.js.
        </p>
      </div>
    </section>
  );
}
