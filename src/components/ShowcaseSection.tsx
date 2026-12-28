"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
import { MotionConfig, motion } from "motion/react";

const SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 22,
  mass: 0.85,
};

interface OrganicSticker {
  id: string;
  name: string;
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
    Component: Ryujin,
    size: 128,
    rotate: -10,
    hoverRotate: -3,
    positionClass: "left-1 top-1 sm:left-[3%] sm:top-2",
  },
  {
    id: "cinder-edge",
    name: "Cinder Edge",
    Component: CinderEdge,
    size: 92,
    rotate: 18,
    hoverRotate: 26,
    positionClass: "left-[19%] top-1 hidden md:block",
  },
  {
    id: "huh",
    name: "Huh",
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
    Component: Nah,
    size: 82,
    rotate: 14,
    hoverRotate: 4,
    positionClass: "right-[24%] top-2 hidden lg:block",
  },
  {
    id: "kain",
    name: "Kain",
    Component: Kain,
    size: 118,
    rotate: 8,
    hoverRotate: 1,
    positionClass: "right-1 top-1 sm:right-[4%] sm:top-1",
  },

  /* Mid Left */
  {
    id: "sable-ruby",
    name: "Sable Ruby",
    Component: SableRuby,
    size: 122,
    rotate: -6,
    hoverRotate: 1,
    positionClass: "left-[2%] top-[33%] hidden sm:block",
  },
  {
    id: "caught-a-bug",
    name: "Caught a Bug",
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
    Component: Snap,
    size: 88,
    rotate: -10,
    hoverRotate: -2,
    positionClass: "right-[14%] top-[31%] hidden lg:block",
  },
  {
    id: "riven",
    name: "Riven",
    Component: Riven,
    size: 124,
    rotate: 7,
    hoverRotate: 0,
    positionClass: "right-[2%] top-[35%] hidden sm:block",
  },

  /* Lower & Bottom Left */
  {
    id: "kickflip",
    name: "Kickflip",
    Component: Kickflip,
    size: 108,
    rotate: 9,
    hoverRotate: 2,
    positionClass: "left-[3%] bottom-[17%] hidden md:block",
  },
  {
    id: "fenrir",
    name: "Fenrir",
    Component: Fenrir,
    size: 134,
    rotate: -8,
    hoverRotate: -1,
    positionClass: "left-1 bottom-1 sm:left-[12%] sm:bottom-1",
  },
  {
    id: "pitstop",
    name: "Pitstop",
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
    Component: BestLife,
    size: 88,
    rotate: -8,
    hoverRotate: 0,
    positionClass: "right-[16%] top-[56%] hidden lg:block",
  },
  {
    id: "sable-frost",
    name: "Sable Frost",
    Component: SableFrost,
    size: 120,
    rotate: 6,
    hoverRotate: -1,
    positionClass: "right-[2%] bottom-[17%] hidden md:block",
  },
  {
    id: "zombie-snarl",
    name: "Zombie Snarl",
    Component: ZombieSnarl,
    size: 102,
    rotate: -9,
    hoverRotate: -2,
    positionClass: "right-1 bottom-1 sm:right-[14%] sm:bottom-2",
  },
  {
    id: "scarlet-cross",
    name: "Scarlet Cross",
    Component: ScarletCross,
    size: 92,
    rotate: 12,
    hoverRotate: 4,
    positionClass: "right-[30%] bottom-3 hidden lg:block",
  },
];

function StickerNode({ sticker }: { sticker: OrganicSticker }) {
  const StickerComp = sticker.Component;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotate: sticker.rotate * 1.25 }}
      whileInView={{ opacity: 1, scale: 1, rotate: sticker.rotate }}
      viewport={{ once: true, amount: 0.15 }}
      transition={SPRING}
      whileHover={{
        y: -6,
        scale: 1.09,
        rotate: sticker.hoverRotate,
        transition: SPRING,
      }}
      className={`pointer-events-auto absolute z-10 origin-center scale-65 cursor-pointer select-none sm:scale-90 lg:scale-100 ${sticker.positionClass}`}
    >
      <StickerComp size={sticker.size} aria-label={sticker.name} />
    </motion.div>
  );
}

export function ShowcaseSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden pt-14 pb-10 text-as-text-strong sm:pt-24 sm:pb-14">
        <div className="relative mx-auto flex min-h-112 max-w-5xl items-center justify-center px-4 sm:min-h-145 sm:px-6">
          {/* Organic Surrounding Stickers */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {ORGANIC_STICKERS.map((sticker) => (
              <StickerNode key={sticker.id} sticker={sticker} />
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
          <div className="relative z-20 mx-auto max-w-2xl px-4 text-center">
            {/* Red Cartoon Annotation: "BORING UI? NEVER!" (clear of Huh & StrawHat) */}
            <div className="mb-10 inline-flex items-center gap-1.5 font-hand text-xl text-as-brand-red -rotate-3 sm:mb-14 sm:translate-x-10 sm:text-2xl">
              <span>BORING UI? NEVER!</span>
            </div>
            <h2 className="text-[2.65rem] font-black uppercase leading-[0.86] tracking-tighter text-as-text-strong sm:text-7xl md:text-8xl">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={SPRING}
                className="block"
              >
                <span className="relative inline-block">
                  NOT
                  <svg
                    viewBox="0 0 130 72"
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+24px)] stroke-as-brand-red"
                    fill="none"
                    strokeWidth="4"
                    strokeLinecap="round"
                  >
                    <motion.path
                      d="M18 18C42 4 98 5 116 26C130 43 108 64 66 65C26 66 5 49 12 28C16 17 34 11 54 11"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.55, delay: 0.25, ease: "easeOut" }}
                    />
                  </svg>
                </span>{" "}
                <span className="inline-block">
                  <span className="relative inline-block">
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0, y: -12, rotate: -24, scale: 0.85 }}
                      whileInView={{ opacity: 1, y: 0, rotate: 10, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ ...SPRING, delay: 0.14 }}
                      whileHover={{ rotate: -6, scale: 1.08 }}
                      className="pointer-events-auto absolute -top-11 -left-3 z-20 cursor-pointer sm:-top-14 sm:-left-4 md:-top-16"
                    >
                      <StrawHat size={52} className="sm:hidden" />
                      <StrawHat size={72} className="hidden sm:block md:hidden" />
                      <StrawHat size={86} className="hidden md:block" />
                    </motion.span>
                    Y
                  </span>
                  OUR
                </span>
              </motion.span>

              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ ...SPRING, delay: 0.08 }}
                className="mt-2 block"
              >
                <span className="relative inline-block">
                  AVERAGE
                  <svg
                    viewBox="0 0 260 18"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full stroke-as-brand-cobalt"
                    fill="none"
                    strokeWidth="5"
                    strokeLinecap="round"
                  >
                    <motion.path
                      d="M4 11C68 4 176 4 256 10"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
                    />
                  </svg>
                </span>{" "}
                STICKERS.
              </motion.span>
            </h2>

            {/* Explore Link */}
            <div className="mt-7 flex justify-center">
              <Link
                href="/stickers"
                className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-as-text-strong transition-colors hover:text-as-brand-cobalt sm:text-sm"
              >
                <span>Explore all 62 stickers</span>
                <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Napoleon Quote Sticker Preserved Near Bottom (always visible) */}
            <motion.div
              initial={{ scale: 1, rotate: 3 }}
              whileHover={{ y: -5, scale: 1.08, rotate: -2 }}
              transition={SPRING}
              className="mt-6 inline-block cursor-pointer select-none"
            >
              <MyEnemiesAreMany size={120} aria-label="Napoleon Quote" />
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
