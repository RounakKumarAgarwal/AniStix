"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

export interface FaqItem {
  q: string;
  a: string;
}

const INLINE_CODE_PATTERN =
  /(import \{ Jinx \} from "anistix"|pnpm add anistix|npm i anistix|sideEffects: false|className|\.svg|\bsize\b)/g;

function renderFormattedAnswer(text: string): ReactNode[] {
  return text.split(INLINE_CODE_PATTERN).map((part, idx) => {
    if (idx % 2 === 1) {
      return (
        <code
          key={`${part}-${idx}`}
          className="rounded-md border border-as-line/80 bg-as-well px-1.5 py-0.5 font-mono text-[12px] font-semibold text-as-text-strong in-[.dark]:border-white/15 in-[.dark]:bg-white/10"
        >
          {part}
        </code>
      );
    }
    return part;
  });
}

const SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 28,
  mass: 0.85,
};

function AngularToggleIcon({
  isOpen,
  isHovered,
}: {
  isOpen: boolean;
  isHovered: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`size-5 shrink-0 ${
        isOpen ? "text-white" : "text-as-brand-cobalt in-[.dark]:text-blue-400"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="square"
      animate={{
        rotate: isOpen ? 45 : isHovered ? 90 : 0,
        scale: !isOpen && isHovered ? 1.12 : 1,
      }}
      transition={SPRING}
    >
      <path d="M4 12H20" />
      <path d="M12 4V20" />
    </motion.svg>
  );
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left Visual Column (~30%, desktop only) */}
        <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:items-start lg:text-left">
          <div className="relative">
            <h3 className="text-5xl font-black uppercase leading-[0.9] tracking-tighter text-as-text-strong">
              <span className="block">GOT</span>
              <span className="block text-as-brand-cobalt in-[.dark]:text-blue-400">
                QUESTIONS?
              </span>
            </h3>

            {/* Subtle Hand-Drawn Arrow Pointing Toward Questions */}
            <svg
              viewBox="0 0 88 32"
              aria-hidden="true"
              className="mt-2 h-7 w-20 stroke-as-brand-red"
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12C28 22 56 20 80 14" />
              <path d="M70 6L82 14L72 24" />
            </svg>
          </div>

          <div className="mt-5">
            <p className="text-xs font-medium text-as-text-faint">
              Still need help?
            </p>
            <a
              href="https://github.com/holyarsenic/AniStix/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 border-b-2 border-as-brand-red pb-0.5 font-mono text-xs font-bold uppercase tracking-wider text-as-text-strong hover:border-as-brand-cobalt hover:text-as-brand-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-as-brand-cobalt"
            >
              <span>Ask on GitHub</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Right Editorial Accordion Column (~70%) */}
        <div className="space-y-3 lg:col-span-8">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={item.q}
                animate={{ y: !isOpen && isHovered ? -2 : 0 }}
                transition={SPRING}
                className={`relative overflow-hidden rounded-tl-2xl rounded-tr-sm rounded-br-2xl rounded-bl-sm border bg-as-surface in-[.dark]:bg-[#12121a] ${
                  !isOpen && isHovered
                    ? "border-as-brand-cobalt in-[.dark]:border-blue-400"
                    : "border-as-line/85 in-[.dark]:border-white/12"
                }`}
              >

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt sm:gap-4 sm:px-5 sm:py-4 ${
                    isOpen
                      ? "bg-as-brand-red text-white"
                      : "bg-transparent text-as-text-strong"
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-2.5 sm:gap-4">
                    <span
                      className={`w-6 shrink-0 font-mono text-sm font-black tracking-tight sm:w-7 sm:text-xl ${
                        isOpen
                          ? "text-white"
                          : "text-as-brand-cobalt in-[.dark]:text-blue-400"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-extrabold leading-snug tracking-tight sm:text-[15px]">
                      {item.q}
                    </span>
                  </div>

                  <AngularToggleIcon isOpen={isOpen} isHovered={isHovered} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: SPRING,
                        opacity: { duration: 0.18 },
                      }}
                      className="overflow-hidden bg-as-surface in-[.dark]:bg-[#12121a]"
                    >
                      <p className="px-3.5 py-3 text-[13px] leading-relaxed text-as-text sm:px-5 sm:py-4 sm:pl-15 sm:text-sm">
                        {renderFormattedAnswer(item.a)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}

          {/* Mobile & Tablet GitHub Link */}
          <div className="flex items-center justify-center gap-2 pt-2 lg:hidden">
            <span className="text-xs font-medium text-as-text-faint">
              Still need help?
            </span>
            <a
              href="https://github.com/holyarsenic/AniStix/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b-2 border-as-brand-red pb-0.5 font-mono text-xs font-bold uppercase tracking-wider text-as-text-strong hover:border-as-brand-cobalt hover:text-as-brand-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-as-brand-cobalt"
            >
              <span>Ask on GitHub</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
