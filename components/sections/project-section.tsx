"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

type Project = {
  number: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  status: string;
  cover?: string;
  alt?: string;
  live?: string;
  code?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "PTESOL",
    tagline: "TOEFL ITP prep, without the guesswork",
    description: `A free web platform for practicing TOEFL ITP under real exam conditions. It runs the full test, Listening, Structure, and Reading, and scores it on the actual 310-677 institutional scale, plus section-by-section drills, AI-generated score analysis, a leaderboard, and an admin panel for managing questions and sessions.\n\nI built the frontend myself on Next.js 16 with the App Router and React Server Components. The backend, wired through Supabase and the Groq API for the AI analysis, I built working alongside an AI, learning the pieces as I went rather than starting from deep backend experience.`,
    tags: ["Next.js 16", "Supabase", "Tailwind v4", "shadcn/ui", "Groq API"],
    live: "https://www.open-toelf.my.id/",
    code: "https://github.com/mujabaralno/openToefl",
    status: "Live",
    cover: "/project-1.png"
  },
];

export const ProjectSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="project"
      aria-labelledby="projects-title"
      className="w-full bg-zinc-950 p-2 sm:p-4"
    >
      <div className="relative overflow-hidden rounded-2xl bg-zinc-950 text-[#E1E0CC] md:rounded-[2rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 px-4 py-14 sm:px-6 sm:py-20 md:px-10 md:py-28">
          <div className="mb-16 flex items-end justify-between border-b border-[#E1E0CC]/20 pb-4 md:mb-24">
            <motion.p
              initial={reduceMotion ? false : { y: 12, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease }}
              className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E1E0CC]/80 sm:text-xs"
            >
              PROJECTS
            </motion.p>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#E1E0CC]/50 sm:text-xs">
              Selected work <span aria-hidden="true">*</span>
            </span>
          </div>

          <motion.h2
            id="projects-title"
            initial={reduceMotion ? false : { y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mb-20 max-w-[11ch] text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.84] tracking-[-0.07em] md:mb-28"
          >
            Things I&apos;ve shipped, and one I&apos;m still building.
          </motion.h2>

          <div className="divide-y divide-[#E1E0CC]/20">
            {projects.map((project, index) => (
              <motion.article
                key={project.number}
                initial={reduceMotion ? false : { y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.8, delay: index * 0.12, ease }}
                className="group grid grid-cols-12 gap-y-8 py-10 first:pt-0 last:pb-0 md:gap-x-6 md:py-16"
              >
                <div className="col-span-2 text-sm text-[#E1E0CC]/55 md:col-span-1">
                  {project.number}<span aria-hidden="true">*</span>
                </div>

                <div className="col-span-10 md:col-span-7">
                  <div className="mb-8 overflow-hidden rounded-xl border border-[#E1E0CC]/15 bg-zinc-900/70 md:mb-10">
                    {project.cover ? (
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <Image
                          fill
                          sizes="(min-width: 768px) 58vw, 92vw"
                          src={project.cover}
                          alt={project.alt ?? `${project.title} project cover`}
                          className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/45 to-transparent" />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/9] items-end bg-[radial-gradient(circle_at_75%_25%,rgba(225,224,204,0.35),transparent_28%),linear-gradient(135deg,#27272a,#09090b)] p-5 sm:p-8">
                        <span className="text-[clamp(2rem,7vw,5.5rem)] font-medium uppercase leading-none tracking-[-0.06em] text-[#E1E0CC]/90">
                          {project.title}<span aria-hidden="true">*</span>
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-[clamp(2.5rem,6vw,6rem)] font-medium leading-[0.86] tracking-[-0.07em]">
                    {project.title}<span aria-hidden="true">*</span>
                  </h3>
                  <p className="mt-4 text-base text-[#E1E0CC]/70 sm:text-lg">
                    {project.tagline}
                  </p>
                </div>

                <div className="col-span-10 col-start-3 md:col-span-4 md:col-start-9 md:pt-1">
                  <div className="flex h-full flex-col">
                    <div className="space-y-5 text-sm leading-[1.55] text-[#E1E0CC]/75 sm:text-base">
                      {project.description.split("\n\n").map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#E1E0CC]/25 px-3 py-1 text-[10px] uppercase tracking-[0.08em] text-[#E1E0CC]/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#E1E0CC]/55">
                        <span className="size-1.5 rounded-full bg-[#E1E0CC]" />
                        {project.status}
                      </span>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visit ${project.title} live site`}
                          className="ml-auto inline-flex items-center gap-2 rounded-full border border-[#E1E0CC]/35 px-4 py-2 text-xs text-[#E1E0CC] outline-none transition hover:bg-[#E1E0CC] hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-[#E1E0CC] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                        >
                          Live <ExternalLink aria-hidden="true" className="size-3.5" />
                        </a>
                      )}
                      {project.code && (
                        <a
                          href={project.code}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${project.title} source code`}
                          className="inline-flex items-center gap-2 rounded-full border border-[#E1E0CC]/35 px-4 py-2 text-xs text-[#E1E0CC] outline-none transition hover:bg-[#E1E0CC] hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-[#E1E0CC] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                        >
                          Code <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
