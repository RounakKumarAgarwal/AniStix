"use client";

import { useState, type ComponentType } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Buffering,
  Fenrir,
  Jinx,
  NoodlePanic,
  type StickerProps,
} from "anistix";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { CopyButton } from "./CopyButton";

type StageBackground = "paper" | "studio";

interface DemoSticker {
  id: string;
  label: string;
  componentName: string;
  pack: string;
  Component: ComponentType<StickerProps>;
}

const DEMO_STICKERS: DemoSticker[] = [
  {
    id: "jinx",
    label: "Jinx",
    componentName: "Jinx",
    pack: "Halftone Pop",
    Component: Jinx,
  },
  {
    id: "fenrir",
    label: "Fenrir",
    componentName: "Fenrir",
    pack: "Ronin Warriors",
    Component: Fenrir,
  },
  {
    id: "buffering",
    label: "Buffering",
    componentName: "Buffering",
    pack: "Dev & Coding",
    Component: Buffering,
  },
  {
    id: "noodle-panic",
    label: "Noodle Panic",
    componentName: "NoodlePanic",
    pack: "Dev & Coding",
    Component: NoodlePanic,
  },
];

const STAGE_BACKGROUNDS: Array<{ id: StageBackground; label: string }> = [
  { id: "paper", label: "Paper" },
  { id: "studio", label: "Studio" },
];

const SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 26,
  mass: 0.85,
};

export function DropInPreviewSection() {
  const [activeId, setActiveId] = useState<string>("noodle-panic");
  const [size, setSize] = useState<number>(148);
  const [stageBg, setStageBg] = useState<StageBackground>("studio");

  const active =
    DEMO_STICKERS.find((item) => item.id === activeId) ?? DEMO_STICKERS[0];
  const ActiveSticker = active.Component;

  const tsxSnippet = `import { ${active.componentName} } from "anistix";\n\n<${active.componentName} size={${size}} />`;
  const stageGroundClass =
    stageBg === "paper" ? "as-ground-paper" : "as-ground-studio";

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="live-demo-heading"
        className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12"
      >
        {/* Centered Heading matching Common Questions & Installation */}
        <div className="mb-8 flex items-center justify-center gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 28 20"
            className="h-4 w-6 shrink-0 text-as-brand-red"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          >
            <path d="M4 4l10 12" />
            <path d="M16 2l8 12" />
          </svg>
          <h2
            id="live-demo-heading"
            className="text-balance text-center text-3xl font-black uppercase tracking-tight text-as-text-strong sm:text-4xl"
          >
            Try It Live
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 28 20"
            className="h-4 w-6 shrink-0 text-as-brand-cobalt"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          >
            <path d="M24 4L14 16" />
            <path d="M12 2L4 14" />
          </svg>
        </div>

        <div className="rounded-3xl border-2 border-[#09090b] bg-as-surface p-5 sm:p-6 in-[.dark]:border-white/25">
          {/* Header matching Sticker Preview Modal */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-as-line-faint pb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-lg font-black uppercase tracking-tight text-as-text-strong sm:text-xl">
                {active.label}
              </h2>
              <span className="rounded-lg bg-as-brand-cobalt px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                {active.pack}
              </span>
            </div>

            <Link
              href="/stickers"
              className="group inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border-2 border-[#121218] bg-as-brand-red px-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-as-brand-red-hover in-[.dark]:border-[#09090e]"
            >
              <span>All 62 Stickers</span>
              <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* 2-Column Body matching Sticker Preview Modal */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-stretch md:gap-6">
            {/* Left: Live Sticker Stage */}
            <div
              className={`flex h-60 items-center justify-center overflow-hidden rounded-2xl border-2 border-as-line p-4 sm:h-64 md:h-auto md:min-h-80 ${stageGroundClass}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotate: 4 }}
                  transition={SPRING}
                >
                  <ActiveSticker size={size} aria-label={active.label} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Controls + Usage */}
            <div className="flex min-w-0 flex-col justify-between gap-4">
              {/* Controls Card */}
              <div className="space-y-4 rounded-2xl border border-as-line-faint bg-as-well/55 p-4">
                <label className="flex items-center gap-3">
                  <span className="w-24 shrink-0 text-xs font-bold uppercase tracking-wider text-as-text-faint">
                    Size
                  </span>
                  <input
                    type="range"
                    min={72}
                    max={184}
                    step={4}
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="h-1.5 min-w-0 flex-1 cursor-pointer accent-as-brand-red"
                  />
                  <span className="w-13 shrink-0 rounded-md border border-as-line-faint bg-as-surface py-0.5 text-center font-mono text-xs font-bold text-as-text-strong">
                    {size}px
                  </span>
                </label>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-as-text-faint">
                    Background
                  </span>
                  <div className="flex items-center gap-2.5">
                    {STAGE_BACKGROUNDS.map((bg) => {
                      const isActive = stageBg === bg.id;
                      const swatchClass =
                        bg.id === "paper" ? "bg-[#ffffff]" : "bg-[#09090b]";
                      return (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => setStageBg(bg.id)}
                          aria-label={`${bg.label} background`}
                          title={bg.label}
                          className={`size-6.5 cursor-pointer rounded-full border border-black/25 in-[.dark]:border-white/45 ${swatchClass} ${
                            isActive
                              ? "ring-2 ring-as-brand-cobalt ring-offset-2 ring-offset-as-surface"
                              : "opacity-80 hover:opacity-100"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-as-text-faint">
                    Sticker
                  </span>
                  <div
                    role="group"
                    aria-label="Choose demo sticker"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {DEMO_STICKERS.map((item) => {
                      const isActive = item.id === active.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveId(item.id)}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold ${
                            isActive
                              ? "border-as-brand-red bg-as-brand-red text-white"
                              : "border-as-line-faint bg-as-surface text-as-text-strong hover:border-as-brand-cobalt"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Usage Card */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-as-text-faint">
                    Usage
                  </span>
                  <span className="font-mono text-[11px] font-medium text-as-text-faint">
                    Live TSX Preview
                  </span>
                </div>

                <div className="overflow-hidden rounded-2xl border border-as-line-faint bg-as-well/55">
                  <div className="flex items-center justify-between gap-2 border-b border-as-line-faint px-3.5 py-2">
                    <span className="min-w-0 truncate font-mono text-[11px] font-semibold text-as-text-faint">
                      &lt;{active.componentName} /&gt;
                    </span>
                    <CopyButton
                      text={tsxSnippet}
                      label="Copy code"
                      copiedLabel="Copied!"
                      variant="primary"
                      className="h-7 shrink-0 rounded-lg px-2.5 text-[11px] font-semibold"
                    />
                  </div>
                  <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-5 text-as-text-strong">
                    <code>{tsxSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
