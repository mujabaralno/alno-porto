"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useTheme } from "next-themes";

import { WordsPullUp } from "../shared/words-pull-up";

const ease = [0.16, 1, 0.3, 1] as const;

export const HeroSection = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.1]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="min-h-svh w-full bg-zinc-950 p-2 sm:p-4"
    >
      <div className="relative min-h-[calc(100svh-1rem)] w-full overflow-hidden rounded-2xl bg-zinc-900 sm:min-h-[calc(100svh-2rem)] md:rounded-[2rem]">
        {mounted && (
          <motion.div
            className="absolute -inset-y-[10%] inset-x-0"
            initial={reduceMotion ? false : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease }}
            style={
              reduceMotion
                ? undefined
                : { y: imageY, scale: imageScale }
            }
          >
            <Image
              fill
              priority
              sizes="100vw"
              src={
                resolvedTheme === "dark"
                  ? "/hero-dark.png"
                  : "/hero-light.png"
              }
              alt="Portrait of Alno Mujabar against an atmospheric studio backdrop"
              className="object-cover"
            />
          </motion.div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/55 via-black/15 to-black/90"
        />

        <div className="relative z-10 flex min-h-[calc(100svh-1rem)] flex-col px-4 pb-6 pt-20 sm:min-h-[calc(100svh-2rem)] sm:px-6 sm:pb-8 md:px-10 md:pb-10 md:pt-16">
          <motion.p
            initial={reduceMotion ? false : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[#E1E0CC]/80 sm:text-xs"
          >
            Portfolio
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.18, ease }}
            className="max-w-[12ch] text-[clamp(4.5rem,21vw,13rem)] font-medium leading-[0.78] tracking-[-0.075em] text-[#E1E0CC] md:max-w-none md:text-[clamp(7rem,13.5vw,13rem)] md:leading-[0.8]"
          >
            {reduceMotion ? (
              <span>ALNO MUJABAR*</span>
            ) : (
              <WordsPullUp text="ALNO MUJABAR" showAsterisk />
            )}
          </motion.h1>

          <div className="mt-auto grid grid-cols-12 items-end gap-x-4 gap-y-8 pt-10 md:gap-x-6">
            <motion.div
              initial={reduceMotion ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease }}
              className="order-2 col-span-12 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#E1E0CC]/70 sm:order-1 sm:col-span-6 sm:text-xs lg:col-span-8"
            >
              <span className="flex size-8 items-center justify-center rounded-full border border-[#E1E0CC]/35 sm:size-9">
                <ArrowDown aria-hidden="true" className="size-3.5" />
              </span>
              <span>Scroll</span>
            </motion.div>

            <div className="order-1 col-span-12 flex flex-col items-start gap-5 sm:order-2 sm:col-span-6 lg:col-span-4">
              <motion.p
                initial={reduceMotion ? false : { y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.45, ease }}
                className="max-w-md text-xs leading-[1.5] text-white/85 sm:text-sm md:text-base"
              >
                Software engineer building fast, motion-minded interfaces on the
                web. Recently graduated, currently shipping side projects and
                looking for the next thing worth building.
              </motion.p>

              <motion.a
                href="#contact"
                initial={reduceMotion ? false : { y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.62, ease }}
                className="group inline-flex items-center gap-3 rounded-full bg-[#E1E0CC] py-1 pl-5 pr-1 text-sm font-medium text-black outline-none transition-[gap,transform] duration-300 hover:gap-4 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#E1E0CC] focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:text-base"
              >
                Get in touch
                <span className="flex size-9 items-center justify-center rounded-full bg-black sm:size-10">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-[#E1E0CC] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
