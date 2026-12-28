"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

export interface FaqItem {
  q: string;
  a: string;
}

const SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 28,
  mass: 0.85,
};

function AngularToggleIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`size-5 shrink-0 transition-colors duration-150 ${
        isOpen ? "text-white" : "text-as-brand-cobalt in-[.dark]:text-blue-400"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="square"
      animate={{ rotate: isOpen ? 180 : 0 }}
      transition={SPRING}
    >
      <path d="M4 12H20" />
      <motion.path
        d="M12 4V20"
        initial={false}
        animate={{
          scaleY: isOpen ? 0 : 1,
          opacity: isOpen ? 0 : 1,
        }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: "12px", originY: "12px" }}
      />
    </motion.svg>
  );
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Visual Column (~30%) */}
        <div className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left">
          <div className="relative">
            <h3 className="text-4xl font-black uppercase leading-[0.9] tracking-tighter text-as-text-strong sm:text-5xl">
              <span className="block">GOT</span>
              <span className="block text-as-brand-cobalt in-[.dark]:text-blue-400">
                QUESTIONS?
              </span>
            </h3>

            {/* Subtle Hand-Drawn Arrow Pointing Toward Questions */}
            <svg
              viewBox="0 0 88 32"
              aria-hidden="true"
              className="mt-2 hidden h-7 w-20 stroke-as-brand-red lg:block"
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
              className="mt-1 inline-flex items-center gap-1.5 border-b-2 border-as-brand-red pb-0.5 font-mono text-xs font-bold uppercase tracking-wider text-as-text-strong transition-colors duration-150 hover:border-as-brand-cobalt hover:text-as-brand-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-as-brand-cobalt"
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
                layout
                transition={{ layout: SPRING }}
                className="relative overflow-hidden rounded-tl-[16px] rounded-tr-[4px] rounded-br-[16px] rounded-bl-[4px] border border-as-line/85 bg-as-surface in-[.dark]:border-white/12 in-[.dark]:bg-[#12121a]"
              >
                {/* Hover Blue Edge Accent on Collapsed Panels */}
                {!isOpen && (
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      scaleY: isHovered ? 1 : 0,
                      opacity: isHovered ? 1 : 0,
                    }}
                    transition={{ duration: 0.16 }}
                    className="absolute inset-y-0 left-0 z-20 w-[3px] bg-as-brand-cobalt"
                  />
                )}

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-as-brand-cobalt sm:px-5 sm:py-4 ${
                    isOpen
                      ? "bg-as-brand-red text-white"
                      : "bg-transparent text-as-text-strong"
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-4">
                    <motion.span
                      animate={{ x: !isOpen && isHovered ? 4 : 0 }}
                      transition={SPRING}
                      className={`shrink-0 font-mono text-lg font-black tracking-tight sm:text-xl ${
                        isOpen
                          ? "text-white"
                          : "text-as-brand-cobalt in-[.dark]:text-blue-400"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </motion.span>
                    <span className="text-sm font-extrabold leading-snug tracking-tight sm:text-[15px]">
                      {item.q}
                    </span>
                  </div>

                  <AngularToggleIcon isOpen={isOpen} />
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
                      <p className="px-4 py-3.5 text-sm leading-relaxed text-as-text sm:px-5 sm:py-4 sm:pl-15">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionConfig>
  );
}
