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
import { MotionConfig, motion } from "motion/react";

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const eyesRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function onMove(e: PointerEvent) {
      const rect = eyesRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(3.5, Math.hypot(e.clientX - cx, e.clientY - cy) / 40);
      setPupil({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist });
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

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
      <section className="relative overflow-hidden text-as-text-strong">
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

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-24 pb-12 text-center sm:px-6 sm:pt-28 sm:pb-16">
          {/* Main Artwork + Static Surrounding Stickers */}
          <div className="relative w-full max-w-4xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-5 z-20 -rotate-12 scale-75 sm:left-3 sm:-top-6 sm:scale-90 md:scale-100"
            >
              <NahLarp size={102} />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-4 z-20 rotate-12 scale-75 sm:right-4 sm:-top-5 sm:scale-90 md:scale-100"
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
              className="pointer-events-none absolute right-2 -bottom-5 z-20 -rotate-7 scale-75 sm:right-8 sm:-bottom-6 sm:scale-90 md:scale-100"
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
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/stickers"
              className="group inline-flex h-10 items-center justify-center gap-2.5 rounded-lg border border-black/25 bg-as-brand-red px-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_1px_2px_rgba(0,0,0,0.12)] transition-[background-color,transform] duration-150 hover:bg-as-brand-red-hover active:scale-97 in-[.dark]:border-white/20"
            >
              <span>Browse 62 Stickers</span>
              <span
                ref={eyesRef}
                aria-hidden="true"
                className="inline-flex items-center gap-1"
              >
                {[0, 1].map((eye) => (
                  <span
                    key={eye}
                    className="relative flex size-5 items-center justify-center rounded-full bg-white"
                  >
                    <span
                      style={{
                        transform: `translate(${pupil.x}px, ${pupil.y}px)`,
                      }}
                      className="size-2.5 rounded-full bg-[#09090b] transition-transform duration-75 ease-out"
                    />
                  </span>
                ))}
              </span>
            </Link>

            <button
              type="button"
              onClick={handleCopyCommand}
              className="group inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-as-line bg-as-surface px-4 font-mono text-xs font-bold text-as-text-strong shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_1px_2px_rgba(0,0,0,0.06)] transition-[border-color,color,transform] duration-150 hover:border-as-brand-cobalt hover:text-as-brand-cobalt active:scale-97 in-[.dark]:border-white/15 in-[.dark]:bg-[#161620] in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <span className="text-as-brand-cobalt">$</span>
              <span>pnpm add anistix</span>
              {copied ? (
                <Check className="size-3.5 text-emerald-500" />
              ) : (
                <Copy className="size-3.5 text-as-text-faint transition-colors group-hover:text-as-brand-cobalt" />
              )}
            </button>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
