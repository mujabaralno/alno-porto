"use client";

import { ArrowUp } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { socialLinks } from "@/constants/social-links";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Project", href: "#project" },
  { label: "Contact", href: "#contact" },
];

export const Footer = () => {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="w-full bg-zinc-950 p-2 pt-0 sm:p-4 sm:pt-0">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="rounded-2xl border border-[#E1E0CC]/15 bg-zinc-950 px-4 py-8 text-[#E1E0CC]/60 md:rounded-[2rem] md:px-10 md:py-10"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <p className="text-sm font-medium tracking-[-0.04em] text-[#E1E0CC] sm:text-base">
              ALNO MUJABAR<span aria-hidden="true">*</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#E1E0CC]/45 sm:text-sm">
              © 2026 Alno Mujabar. Designed and built end to end.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3">
            <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#E1E0CC]/35">
              Navigate
            </p>
            <ul className="space-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="outline-none transition-colors hover:text-[#E1E0CC] focus-visible:rounded-sm focus-visible:text-[#E1E0CC] focus-visible:ring-2 focus-visible:ring-[#E1E0CC]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Social links" className="md:col-span-3">
            <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#E1E0CC]/35">
              Elsewhere
            </p>
            <ul className="space-y-2 text-sm">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="outline-none transition-colors hover:text-[#E1E0CC] focus-visible:rounded-sm focus-visible:text-[#E1E0CC] focus-visible:ring-2 focus-visible:ring-[#E1E0CC]"
                  >
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#top"
            aria-label="Back to top"
            className="flex size-10 items-center justify-center self-end rounded-full border border-[#E1E0CC]/25 text-[#E1E0CC] outline-none transition hover:-translate-y-1 hover:border-[#E1E0CC] focus-visible:ring-2 focus-visible:ring-[#E1E0CC] md:col-span-1 md:justify-self-end"
          >
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
