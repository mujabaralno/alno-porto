"use client";

import { motion, useReducedMotion } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

const bodyCopy = [
  "I'm Alno, a software engineer recently graduated from Universitas Garut. Right now I'm finishing a thesis that compares how Next.js renders pages under real load, server-side against client-side, measured in things like TBT and INP rather than gut feeling.",
  "Most of what I build starts from something I needed myself. TOEFL prep drills felt tedious to run manually, so I built PTESOL, a free ITP simulation platform. I handled the frontend end to end. The backend logic I built alongside an AI, picking up Supabase and API design along the way.",
  "Before that, I spent a few months at a small creative agency redesigning client websites, the kind of work that teaches you how a good idea survives an actual deadline.",
  "I like interfaces that move with intent. Not motion for its own sake. Motion that shows where to look next. This site is where I get to test that on my own terms.",
];

const skillCategories = [
  {
    label: "Programming Languages",
    items: ["JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    label: "Frameworks & Libraries",
    items: ["Next.js", "React.js", "Tailwind CSS", "shadcn/ui", "Motion", "GSAP"],
  },
  {
    label: "Tools",
    items: ["GitHub", "Visual Studio Code", "Figma"],
  },
];

const stackContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const groupVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.06 } },
};

const labelVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease } },
};

const pillVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.45, ease } },
};

export const AboutSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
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
          <div className="mb-16 flex items-center justify-between border-b border-zinc-950/20 pb-4 md:mb-24">
            <motion.p
              initial={reduceMotion ? false : { y: 12, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease }}
              className="text-[10px] font-medium uppercase tracking-[0.22em] sm:text-xs"
            >
              ABOUT
            </motion.p>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-950/55 sm:text-xs">
              01 <span aria-hidden="true">/</span> 04
            </span>
          </div>

          <div className="grid grid-cols-12 gap-y-14 md:gap-x-6">
            <motion.h2
              id="about-title"
              initial={reduceMotion ? false : { y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, delay: 0.12, ease }}
              className="col-span-12 max-w-[11ch] text-[clamp(3.5rem,9vw,8.5rem)] font-medium leading-[0.84] tracking-[-0.07em] md:col-span-8 md:max-w-[9ch]"
            >
              Building things I&apos;d actually want to use.
              <span className="ml-[0.04em] align-top text-[0.42em]">*</span>
            </motion.h2>

            <div className="col-span-12 flex flex-col gap-6 md:col-span-4 md:pt-2">
              {bodyCopy.map((paragraph, index) => (
                <motion.p
                  key={paragraph}
                  initial={reduceMotion ? false : { y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.12, ease }}
                  className="max-w-md text-sm leading-[1.55] text-zinc-950/80 sm:text-base"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={reduceMotion ? undefined : stackContainerVariants}
            className="mt-16 border-t border-zinc-950/20 pt-8 md:mt-24 md:pt-10"
          >
            <motion.p
              variants={reduceMotion ? undefined : labelVariants}
              className="mb-8 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-950/55 sm:text-xs"
            >
              Stack
            </motion.p>

            <div className="flex flex-col gap-6 md:gap-7">
              {skillCategories.map((category) => (
                <motion.div
                  key={category.label}
                  variants={reduceMotion ? undefined : groupVariants}
                  className="grid grid-cols-12 gap-y-3 md:gap-x-6"
                >
                  <motion.p
                    variants={reduceMotion ? undefined : labelVariants}
                    className="col-span-12 text-xs font-medium text-zinc-950/55 sm:text-sm md:col-span-3"
                  >
                    {category.label}
                  </motion.p>
                  <ul className="col-span-12 flex flex-wrap gap-2.5 md:col-span-9">
                    {category.items.map((item) => (
                      <motion.li
                        key={item}
                        variants={reduceMotion ? undefined : pillVariants}
                        className="rounded-full border border-zinc-950/15 px-4 py-1.5 text-xs font-medium text-zinc-950/75 sm:text-sm"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};