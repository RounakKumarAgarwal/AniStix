"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-3">
        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={item.q}
              className={`overflow-hidden rounded-2xl border ${
                isOpen
                  ? "border-as-line bg-as-surface"
                  : "border-as-line-faint bg-as-well/70"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-as-line-faint bg-as-canvas font-mono text-xs font-semibold text-as-text-faint">
                    {index + 1}
                  </span>
                  <span className="text-sm font-semibold text-as-text-strong sm:text-base">
                    {item.q}
                  </span>
                </div>

                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-base font-bold text-white transition-colors duration-200 ${
                    isOpen ? "bg-[#dc2626]" : "bg-[#2563eb]"
                  }`}
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pl-14.5 pr-12 text-sm leading-relaxed text-as-text">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center text-xs text-as-text-faint">
        <p>Have any other questions?</p>
        <a
          href="https://github.com/holyarsenic/AniStix/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-1 font-semibold text-as-text-strong hover:underline"
        >
          <span>Ask on GitHub</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </MotionConfig>
  );
}
