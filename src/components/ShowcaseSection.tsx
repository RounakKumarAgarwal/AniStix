"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import {
  BestLife,
  CaughtABug,
  CinderEdge,
  Fenrir,
  Huh,
  Kain,
  Kickflip,
  MyEnemiesAreMany,
  Nah,
  Pitstop,
  Riven,
  Ryujin,
  SableFrost,
  SableRuby,
  ScarletCross,
  Snap,
  StrawHat,
  ZombieSnarl,
  type StickerProps,
} from "anistix";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

const SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 22,
  mass: 0.85,
};

interface OrganicSticker {
  id: string;
  name: string;
  componentName: string;
  Component: ComponentType<StickerProps>;
  size: number;
  rotate: number;
  hoverRotate: number;
  positionClass: string;
}

const ORGANIC_STICKERS: OrganicSticker[] = [
  /* Upper Left */
  {
    id: "ryujin",
    name: "Ryujin",
    componentName: "Ryujin",
    Component: Ryujin,
    size: 128,
    rotate: -10,
    hoverRotate: -3,
    positionClass: "left-[3%] top-2 hidden lg:block",
  },
  {
    id: "cinder-edge",
    name: "Cinder Edge",
    componentName: "CinderEdge",
    Component: CinderEdge,
    size: 92,
    rotate: 18,
    hoverRotate: 26,
    positionClass: "left-[19%] top-1 hidden md:block",
  },
  {
    id: "huh",
    name: "Huh",
    componentName: "Huh",
    Component: Huh,
    size: 84,
    rotate: -12,
    hoverRotate: -4,
    positionClass: "left-[28%] top-1 hidden lg:block",
  },

  /* Upper Right */
  {
    id: "nah",
    name: "Nah",
    componentName: "Nah",
    Component: Nah,
    size: 82,
    rotate: 14,
    hoverRotate: 4,
    positionClass: "right-[24%] top-2 hidden lg:block",
  },
  {
    id: "kain",
    name: "Kain",
    componentName: "Kain",
    Component: Kain,
    size: 118,
    rotate: 8,
    hoverRotate: 1,
    positionClass: "right-[4%] top-1 hidden lg:block",
  },

  /* Mid Left */
  {
    id: "sable-ruby",
    name: "Sable Ruby",
    componentName: "SableRuby",
    Component: SableRuby,
    size: 122,
    rotate: -6,
    hoverRotate: 1,
    positionClass: "left-[2%] top-[33%] hidden lg:block",
  },
  {
    id: "caught-a-bug",
    name: "Caught a Bug",
    componentName: "CaughtABug",
    Component: CaughtABug,
    size: 96,
    rotate: 11,
    hoverRotate: 18,
    positionClass: "left-[14%] top-[47%] hidden lg:block",
  },

  /* Mid Right */
  {
    id: "snap",
    name: "Snap",
    componentName: "Snap",
    Component: Snap,
    size: 88,
    rotate: -10,
    hoverRotate: -2,
    positionClass: "right-[14%] top-[31%] hidden lg:block",
  },
  {
    id: "riven",
    name: "Riven",
    componentName: "Riven",
    Component: Riven,
    size: 124,
    rotate: 7,
    hoverRotate: 0,
    positionClass: "right-[2%] top-[35%] hidden lg:block",
  },

  /* Lower & Bottom Left */
  {
    id: "kickflip",
    name: "Kickflip",
    componentName: "Kickflip",
    Component: Kickflip,
    size: 108,
    rotate: 9,
    hoverRotate: 2,
    positionClass: "left-[3%] bottom-[17%] hidden md:block",
  },
  {
    id: "fenrir",
    name: "Fenrir",
    componentName: "Fenrir",
    Component: Fenrir,
    size: 134,
    rotate: -8,
    hoverRotate: -1,
    positionClass: "left-[12%] bottom-1 hidden lg:block",
  },
  {
    id: "pitstop",
    name: "Pitstop",
    componentName: "Pitstop",
    Component: Pitstop,
    size: 96,
    rotate: 6,
    hoverRotate: -2,
    positionClass: "left-[29%] bottom-3 hidden lg:block",
  },

  /* Lower & Bottom Right */
  {
    id: "best-life",
    name: "Best Life",
    componentName: "BestLife",
    Component: BestLife,
    size: 88,
    rotate: -8,
    hoverRotate: 0,
    positionClass: "right-[16%] top-[56%] hidden lg:block",
  },
  {
    id: "sable-frost",
    name: "Sable Frost",
    componentName: "SableFrost",
    Component: SableFrost,
    size: 120,
    rotate: 6,
    hoverRotate: -1,
    positionClass: "right-[2%] bottom-[17%] hidden md:block",
  },
  {
    id: "zombie-snarl",
    name: "Zombie Snarl",
    componentName: "ZombieSnarl",
    Component: ZombieSnarl,
    size: 102,
    rotate: -9,
    hoverRotate: -2,
    positionClass: "right-[14%] bottom-2 hidden lg:block",
  },
  {
    id: "scarlet-cross",
    name: "Scarlet Cross",
    componentName: "ScarletCross",
    Component: ScarletCross,
    size: 92,
    rotate: 12,
    hoverRotate: 4,
    positionClass: "right-[30%] bottom-3 hidden lg:block",
  },
];

const MOBILE_STRIP_STICKERS = [
  ORGANIC_STICKERS[0], // Ryujin
  ORGANIC_STICKERS[6], // CaughtABug
  ORGANIC_STICKERS[10], // Fenrir
  ORGANIC_STICKERS[8], // Riven
  ORGANIC_STICKERS[5], // SableRuby
  ORGANIC_STICKERS[14], // ZombieSnarl
];

function StickerNode({
  sticker,
  onCopy,
}: {
  sticker: OrganicSticker;
  onCopy: (componentName: string) => void;
}) {
  const StickerComp = sticker.Component;

  return (
    <motion.button
      type="button"
      onClick={() => onCopy(sticker.componentName)}
      title={`Click to copy <${sticker.componentName} />`}
      aria-label={`Copy ${sticker.name} TSX snippet`}
      initial={{ opacity: 0, scale: 0.85, rotate: sticker.rotate * 1.25 }}
      whileInView={{ opacity: 1, scale: 1, rotate: sticker.rotate }}
      viewport={{ once: true, amount: 0.1 }}
      transition={SPRING}
      whileHover={{
        y: -6,
        scale: 1.09,
        rotate: sticker.hoverRotate,
        transition: SPRING,
      }}
      whileTap={{ scale: 0.94 }}
      className={`pointer-events-auto absolute z-10 origin-center scale-65 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-as-brand-cobalt sm:scale-90 lg:scale-100 ${sticker.positionClass}`}
    >
      <StickerComp size={sticker.size} aria-hidden="true" />
    </motion.button>
  );
}

export function ShowcaseSection() {
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopySnippet(componentName: string) {
    try {
      await navigator.clipboard.writeText(`<${componentName} size={120} />`);
      setCopiedName(componentName);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedName(null), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden py-10 text-as-text-strong sm:py-16 lg:pt-18 lg:pb-12">
        <div className="relative mx-auto flex min-h-76 max-w-5xl items-center justify-center px-4 sm:min-h-104 sm:px-6 lg:min-h-142">
          {/* Organic Surrounding Stickers */}
          <div className="pointer-events-none absolute inset-0">
            {ORGANIC_STICKERS.map((sticker) => (
              <StickerNode
                key={sticker.id}
                sticker={sticker}
                onCopy={handleCopySnippet}
              />
            ))}
          </div>

          {/* Secondary Handwritten Cartoon Annotations (no backgrounds) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-15 hidden lg:block"
          >
            {/* Blue annotation near upper-left pointing up-left toward Ryujin / CinderEdge */}
            <div className="absolute left-[13%] top-[20%] flex items-center gap-1 font-hand text-base text-as-brand-cobalt -rotate-4 in-[.dark]:text-blue-400">
              <svg
                viewBox="0 0 36 22"
                className="h-4 w-7 stroke-as-brand-cobalt in-[.dark]:stroke-blue-400"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <motion.path
                  d="M32 17C20 14 10 9 4 4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                />
                <motion.path
                  d="M11 3L3 3L5 11"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.2, delay: 0.5 }}
                />
              </svg>
              <span>Crisp outlines!</span>
            </div>

            {/* Blue annotation near lower-left pointing toward Fenrir */}
            <div className="absolute bottom-[25%] left-[21%] flex items-center gap-1 font-hand text-base text-as-brand-cobalt rotate-3 in-[.dark]:text-blue-400">
              <svg
                viewBox="0 0 38 26"
                className="h-5 w-8 stroke-as-brand-cobalt in-[.dark]:stroke-blue-400"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <motion.path
                  d="M34 6C22 10 12 16 5 21"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                />
                <motion.path
                  d="M4 13L4 22L13 21"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.25, delay: 0.5 }}
                />
              </svg>
              <span>Cool right?</span>
            </div>

            {/* Red annotation near lower-right pointing down-right toward ZombieSnarl */}
            <div className="absolute bottom-[24%] right-[20%] flex items-center gap-1 font-hand text-base text-as-brand-red -rotate-3">
              <span>Pure chaos!</span>
              <svg
                viewBox="0 0 38 26"
                className="h-5 w-8 stroke-as-brand-red"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <motion.path
                  d="M4 6C16 10 26 16 33 21"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: 0.25 }}
                />
                <motion.path
                  d="M25 21L34 22L34 13"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.25, delay: 0.55 }}
                />
              </svg>
            </div>
          </div>

          {/* Central Oversized Typography */}
          <div className="pointer-events-none relative z-20 mx-auto max-w-2xl px-4 text-center">
            {/* Red Cartoon Annotation: "BORING UI? NEVER!" (clear of Huh & StrawHat) */}
            <div className="mb-11 inline-flex items-center gap-1.5 font-hand text-xl text-as-brand-red -rotate-3 sm:mb-14 sm:translate-x-10 sm:text-2xl">
              <span>BORING UI? NEVER!</span>
            </div>

            <div className="relative inline-block">
              <motion.button
                type="button"
                onClick={() => handleCopySnippet("StrawHat")}
                title="Click to copy <StrawHat />"
                aria-label="Copy Straw Hat TSX snippet"
                initial={{ opacity: 0, y: -12, rotate: -20, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, rotate: 10, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ ...SPRING, delay: 0.1 }}
                whileHover={{ rotate: -6, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="pointer-events-auto absolute -top-11 left-[46%] z-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-as-brand-cobalt sm:-top-14 sm:left-[40%] md:-top-16"
              >
                <StrawHat size={52} className="sm:hidden" aria-hidden="true" />
                <StrawHat size={72} className="hidden sm:block md:hidden" aria-hidden="true" />
                <StrawHat size={84} className="hidden md:block" aria-hidden="true" />
              </motion.button>

              <h2 className="text-[2.65rem] font-black uppercase leading-[0.88] tracking-tighter text-as-text-strong sm:text-7xl md:text-8xl">
                <motion.span
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={SPRING}
                  className="block"
                >
                  <span className="relative inline-block">
                    NOT
                    <svg
                      viewBox="0 0 164 84"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-3.5 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+28px)] stroke-as-brand-red sm:-inset-x-5 sm:-inset-y-2.5 sm:h-[calc(100%+20px)] sm:w-[calc(100%+40px)]"
                      fill="none"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    >
                      <motion.path
                        d="M22 18C52 3 128 4 150 28C166 47 140 74 82 76C28 77 4 56 12 31C17 17 38 11 64 10"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
                      />
                    </svg>
                  </span>{" "}
                  YOUR
                </motion.span>

                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ ...SPRING, delay: 0.08 }}
                  className="mt-3 block sm:mt-4"
                >
                  <span className="relative inline-block pb-1 sm:pb-1.5">
                    AVERAGE
                    <svg
                      viewBox="0 0 260 18"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full stroke-as-brand-cobalt sm:-bottom-1.5 sm:h-3.5"
                      fill="none"
                      strokeWidth="5"
                      strokeLinecap="round"
                    >
                      <motion.path
                        d="M4 11C68 4 176 4 256 10"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                      />
                    </svg>
                  </span>{" "}
                  <span className="mt-2 inline-block sm:mt-0">STICKERS.</span>
                </motion.span>
              </h2>
            </div>

            {/* Explore Link */}
            <div className="mt-7 flex flex-col items-center gap-2">
              <Link
                href="/stickers"
                className="pointer-events-auto group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-as-text-strong hover:text-as-brand-cobalt sm:text-sm"
              >
                <span>Explore all 62 stickers</span>
                <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <p className="hidden text-[11px] font-medium text-as-text-faint lg:block">
                Tip: click any sticker to copy its TSX snippet
              </p>
            </div>

            {/* Compact Sticker Row for Mobile & Tablet */}
            <div className="pointer-events-auto mt-6 grid grid-cols-3 place-items-center gap-3 sm:flex sm:flex-wrap sm:justify-center lg:hidden">
              {MOBILE_STRIP_STICKERS.map((sticker) => {
                const StickerComp = sticker.Component;
                return (
                  <motion.button
                    key={sticker.id}
                    type="button"
                    onClick={() => handleCopySnippet(sticker.componentName)}
                    title={`Click to copy <${sticker.componentName} />`}
                    aria-label={`Copy ${sticker.name} TSX snippet`}
                    whileTap={{ scale: 0.92 }}
                    className="cursor-pointer select-none transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt"
                  >
                    <StickerComp size={68} aria-hidden="true" />
                  </motion.button>
                );
              })}
            </div>

            {/* Napoleon Quote Sticker Preserved Near Bottom (always visible) */}
            <motion.button
              type="button"
              onClick={() => handleCopySnippet("MyEnemiesAreMany")}
              title="Click to copy <MyEnemiesAreMany />"
              aria-label="Copy Napoleon Quote TSX snippet"
              initial={{ scale: 1, rotate: 3 }}
              whileHover={{ y: -5, scale: 1.08, rotate: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={SPRING}
              className="pointer-events-auto mt-6 inline-block cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-as-brand-cobalt"
            >
              <MyEnemiesAreMany size={118} aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        {/* Accessible Toast Notification on Sticker Copy */}
        <div
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
        >
          <AnimatePresence>
            {copiedName && (
              <motion.div
                key={copiedName}
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={SPRING}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#09090b] bg-as-brand-cobalt px-4 py-2 font-mono text-xs font-bold text-white shadow-[0_4px_0_rgba(9,9,11,0.2)] in-[.dark]:border-white/25"
              >
                <Check className="size-3.5 shrink-0" strokeWidth={2.8} />
                <span>Copied &lt;{copiedName} size=&#123;120&#125; /&gt;</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}
