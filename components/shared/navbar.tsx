"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { navItems } from "@/constants";
import { cn } from "@/lib/utils";
import { ModeToggle } from "./mode-toggle";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass =
    "text-xs font-medium tracking-[0.02em] text-[#E1E0CC]/75 outline-none transition-colors hover:text-[#E1E0CC] focus-visible:text-[#E1E0CC] md:text-sm";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex flex-col items-center">
      {/* Floating pill */}
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center gap-3 rounded-b-2xl bg-black px-4 py-2 sm:gap-6 md:gap-10 md:rounded-b-3xl md:px-8"
      >
        <Link
          href="#top"
          onClick={() => setOpen(false)}
          className="text-sm font-medium tracking-[-0.03em] text-[#E1E0CC] outline-none transition-opacity hover:opacity-80 focus-visible:opacity-80"
        >
          ALNO<span aria-hidden="true">*</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex lg:gap-10">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="flex size-9 items-center justify-center rounded-full text-[#E1E0CC] outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#E1E0CC] md:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <>
            {/* Click-outside backdrop */}
            <motion.button
              key="backdrop"
              type="button"
              aria-hidden="true"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto fixed inset-0 -z-10 h-svh w-full cursor-default bg-black/40 md:hidden"
            />

            <motion.div
              key="panel"
              id="mobile-menu"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto mt-2 w-[min(100vw-1rem,20rem)] overflow-hidden rounded-2xl bg-black p-2 md:hidden"
            >
              <ul className="flex flex-col">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        linkClass,
                        "flex items-center rounded-xl px-4 py-3 text-base hover:bg-white/5"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
