"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { socialLinks } from "@/constants/social-links";

const ease = [0.16, 1, 0.3, 1] as const;

export const ContactSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="w-full bg-zinc-950 p-2 sm:p-4"
    >
      <div className="relative overflow-hidden rounded-2xl bg-[#E1E0CC] text-zinc-950 md:rounded-[2rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 px-4 py-14 sm:px-6 sm:py-20 md:px-10 md:py-28">
          <div className="mb-16 flex items-end justify-between border-b border-zinc-950/20 pb-4 md:mb-24">
            <motion.p
              initial={reduceMotion ? false : { y: 12, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease }}
              className="text-[10px] font-medium uppercase tracking-[0.22em] sm:text-xs"
            >
              CONTACT
            </motion.p>
            <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-950/55 sm:text-xs">
              Say hello <span aria-hidden="true">*</span>
            </span>
          </div>

          <motion.h2
            id="contact-title"
            initial={reduceMotion ? false : { y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="max-w-[11ch] text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.84] tracking-[-0.07em]"
          >
            Email works best. I check it more than I&apos;d like to admit.
            <span className="ml-[0.04em] align-top text-[0.42em]">*</span>
          </motion.h2>

          <div className="mt-16 grid grid-cols-12 gap-y-12 md:mt-24 md:gap-x-6">
            <motion.div
              initial={reduceMotion ? false : { y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.28, ease }}
              className="col-span-12 md:col-span-7"
            >
              <p className="max-w-xl text-sm leading-[1.55] text-zinc-950/75 sm:text-base">
                The fastest way to reach me is email. I&apos;m also on GitHub if you want to see how something on this site was actually built.
                <br /><br />
                Whether it&apos;s a project, a role, or just a question about a section here, I&apos;ll get back to you.
              </p>

              <a
                href="mailto:alnomujabar13@gmail.com"
                aria-label="Email Alno Mujabar at alnomujabar13@gmail.com"
                className="group mt-10 inline-flex max-w-full items-center gap-3 break-all text-[clamp(1.65rem,4vw,4.5rem)] font-medium leading-none tracking-[-0.065em] outline-none transition-[gap,transform] duration-300 hover:-translate-y-1 hover:gap-5 focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-4 focus-visible:ring-offset-[#E1E0CC]"
              >
                alnomujabar13@gmail.com
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-[#E1E0CC] transition-transform duration-300 group-hover:rotate-12 sm:size-11">
                  <ArrowUpRight aria-hidden="true" className="size-4 sm:size-5" />
                </span>
              </a>
            </motion.div>

            <motion.nav
              aria-label="Social links"
              initial={reduceMotion ? false : { y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.42, ease }}
              className="col-span-12 md:col-span-4 md:col-start-9"
            >
              <ul className="divide-y divide-zinc-950/20 border-y border-zinc-950/20">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 py-4 text-sm outline-none transition-transform duration-300 hover:translate-x-2 focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:ring-offset-[#E1E0CC] sm:text-base"
                    >
                      <span>
                        <span className="mr-4 text-zinc-950/45">{link.label}</span>
                        {link.value}
                      </span>
                      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:rotate-12" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </div>
        </div>
      </div>
    </section>
  );
};
