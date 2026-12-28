"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import {
  Akari,
  AshenVow,
  Buffering,
  Jinx,
  NahLarp,
  NoodlePanic,
} from "anistix";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopyCommand() {
    try {
      await navigator.clipboard.writeText("pnpm add anistix");
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-dvh flex-col justify-center overflow-hidden text-as-text-strong">
        {/* Thin Red & Blue Diagonal Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute left-1/2 top-[44%] h-[3px] w-[200vmax] -translate-x-1/2 -rotate-[14deg] bg-as-brand-red opacity-85" />
          <div className="absolute left-1/2 top-[48%] h-[3px] w-[200vmax] -translate-x-1/2 -rotate-[14deg] bg-as-brand-cobalt opacity-85" />

          <svg
            viewBox="0 0 24 24"
            className="absolute left-[14%] top-[24%] hidden size-5 fill-as-brand-red sm:block"
          >
            <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
          </svg>

          <svg
            viewBox="0 0 24 24"
            className="absolute right-[15%] bottom-[26%] hidden size-6 fill-as-brand-cobalt sm:block"
          >
            <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
          </svg>

          <svg
            viewBox="0 0 44 26"
            className="absolute right-[18%] top-[22%] hidden h-5 w-9 stroke-as-brand-red sm:block"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path d="M4 20L16 4" />
            <path d="M16 22L28 6" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-20 pb-12 text-center sm:px-6 sm:pt-24 sm:pb-16">
          {/* Main Artwork + Static Surrounding Stickers */}
          <div className="relative w-full max-w-4xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-1 -top-3 z-20 -rotate-12 scale-65 sm:left-3 sm:-top-6 sm:scale-90 md:scale-100"
            >
              <NahLarp size={102} />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-1 -top-3 z-20 rotate-12 scale-65 sm:right-4 sm:-top-5 sm:scale-90 md:scale-100"
            >
              <Buffering size={98} />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 top-[36%] z-20 hidden -rotate-8 md:block lg:-left-16"
            >
              <AshenVow size={120} />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 top-[32%] z-20 hidden rotate-9 md:block lg:-right-16"
            >
              <Jinx size={122} />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-2 -bottom-6 z-20 hidden rotate-10 sm:left-8 sm:block"
            >
              <Akari size={104} />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-1 -bottom-4 z-20 -rotate-7 scale-65 sm:right-8 sm:-bottom-6 sm:scale-90 md:scale-100"
            >
              <NoodlePanic size={100} />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="relative z-10"
            >
              <Image
                src="/hero-anistix-sticker.webp"
                alt="AniStix — Anime stickers for React UI"
                width={1829}
                height={860}
                preload
                unoptimized
                className="relative h-auto w-full select-none object-contain"
              />
            </motion.div>
          </div>

          {/* Editorial Description */}
          <p className="mt-7 max-w-xl text-base font-extrabold tracking-tight text-as-text-strong sm:text-xl">
            <span className="relative inline-block">
              62 expressive
              <svg
                viewBox="0 0 180 14"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full stroke-as-brand-cobalt"
                fill="none"
                strokeWidth="4"
                strokeLinecap="round"
              >
                <motion.path
                  d="M3 9C52 3 128 3 177 8"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                />
              </svg>
            </span>{" "}
            anime stickers for React &amp; Next.js.
          </p>

          {/* OS-Style Action Buttons */}
          <div className="mt-7 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/stickers"
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              className="group relative inline-flex h-10 w-full items-center justify-center gap-2.5 overflow-visible rounded-xl border border-black/20 bg-as-brand-red px-5 text-xs font-extrabold uppercase tracking-wider text-white transition-[background-color,transform] duration-150 hover:bg-as-brand-red-hover active:scale-97 sm:w-auto in-[.dark]:border-white/20"
            >
              {/* Hand-drawn anime burst doodle on top-left corner */}
              <motion.svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                animate={{
                  scale: btnHovered ? 1.25 : [1, 1.12, 1],
                  rotate: btnHovered ? -14 : [-6, 4, -6],
                }}
                transition={
                  btnHovered
                    ? { type: "spring", stiffness: 380, damping: 16 }
                    : { repeat: Infinity, duration: 2.4, ease: "easeInOut" }
                }
                className="pointer-events-none absolute -top-2.5 -left-2.5 size-5 stroke-as-brand-cobalt"
                fill="none"
                strokeWidth="2.8"
                strokeLinecap="round"
              >
                <path d="M5 12L2 9M10 6L9 2M15 8L18 5" />
              </motion.svg>

              <span className="relative z-10">Browse 62 Stickers</span>

              {/* Animated hand-drawn comic stars */}
              <span
                aria-hidden="true"
                className="relative z-10 inline-flex items-center gap-0.5"
              >
                <motion.svg
                  viewBox="0 0 24 24"
                  animate={{
                    rotate: btnHovered ? 90 : [0, 18, 0],
                    scale: btnHovered ? 1.2 : [1, 1.12, 1],
                  }}
                  transition={
                    btnHovered
                      ? { type: "spring", stiffness: 360, damping: 18 }
                      : { repeat: Infinity, duration: 2.6, ease: "easeInOut" }
                  }
                  className="size-3.5 fill-white"
                >
                  <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
                </motion.svg>
                <motion.svg
                  viewBox="0 0 24 24"
                  animate={{
                    rotate: btnHovered ? -90 : [0, -20, 0],
                    scale: btnHovered ? 1.15 : [0.85, 1.05, 0.85],
                  }}
                  transition={
                    btnHovered
                      ? { type: "spring", stiffness: 360, damping: 18 }
                      : {
                          repeat: Infinity,
                          duration: 2.6,
                          delay: 0.4,
                          ease: "easeInOut",
                        }
                  }
                  className="size-2.5 fill-white/90"
                >
                  <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
                </motion.svg>
              </span>
            </Link>

            <button
              type="button"
              onClick={handleCopyCommand}
              className="group relative inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-xl border-2 border-[#09090b] bg-transparent px-4 font-mono text-xs font-bold text-as-text-strong transition-colors duration-150 hover:border-as-brand-cobalt active:scale-97 sm:w-auto in-[.dark]:border-white/25"
            >
              <span className="text-as-brand-cobalt transition-transform duration-150 group-hover:translate-x-0.5">
                $
              </span>
              <span>pnpm add anistix</span>
              <Copy className="size-3.5 text-as-text-faint transition-transform duration-150 group-hover:scale-110 group-hover:text-as-brand-cobalt" />

              {/* Crisp solid electric-blue slide-up confirmation (never changes button size) */}
              <AnimatePresence>
                {copied && (
                  <motion.span
                    key="copied-overlay"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 z-10 flex items-center justify-center gap-1.5 bg-as-brand-cobalt text-white"
                  >
                    <Check className="size-3.5" strokeWidth={2.5} />
                    <span>Copied</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
