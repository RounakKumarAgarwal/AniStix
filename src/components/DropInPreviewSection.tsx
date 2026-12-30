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

type StageMode = "paper" | "studio" | "grid";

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

const STAGE_MODES: Array<{ id: StageMode; label: string }> = [
  { id: "paper", label: "Paper" },
  { id: "studio", label: "Studio" },
  { id: "grid", label: "Grid" },
];

const STAGE_CLASSES: Record<StageMode, string> = {
  paper: "as-ground-paper",
  studio: "as-ground-studio",
  grid: "as-checkerboard",
};

const SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 26,
  mass: 0.85,
};

export function DropInPreviewSection() {
  const [activeId, setActiveId] = useState<string>(DEMO_STICKERS[0].id);
  const [size, setSize] = useState<number>(132);
  const [stage, setStage] = useState<StageMode>("paper");

  const active =
    DEMO_STICKERS.find((item) => item.id === activeId) ?? DEMO_STICKERS[0];
  const ActiveSticker = active.Component;

  const tsxSnippet = `import { ${active.componentName} } from "anistix";

export function Badge() {
  return <${active.componentName} size={${size}} />;
}`;

  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="overflow-hidden rounded-3xl border-2 border-[#09090b] bg-as-surface in-[.dark]:border-white/18 in-[.dark]:bg-[#12121a]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Code & Copy */}
            <div className="flex flex-col justify-between gap-6 border-b-2 border-[#09090b] p-6 sm:p-8 lg:col-span-6 lg:border-r-2 lg:border-b-0 in-[.dark]:border-white/15">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="inline-block size-2 rounded-full bg-as-brand-red" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-as-brand-cobalt in-[.dark]:text-blue-400">
                    Drop-in React component
                  </span>
                </div>

                <h2 className="mt-3 text-3xl font-black uppercase leading-[0.95] tracking-tight text-as-text-strong sm:text-4xl">
                  One import.
                  <span className="block text-as-brand-red">Zero bloat.</span>
                </h2>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-as-text">
                  Import stickers by name with tree-shakeable ESM exports. Pick a
                  sticker and adjust size to preview the live TSX snippet.
                </p>

                {/* Live TSX Window */}
                <div className="mt-6 overflow-hidden rounded-2xl border-2 border-[#09090b] bg-[#0f1016] text-zinc-100 in-[.dark]:border-white/18">
                  <div className="flex items-center justify-between gap-3 border-b border-white/12 bg-[#171822] px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-2.5 rounded-full bg-as-brand-red"
                      />
                      <span
                        aria-hidden="true"
                        className="size-2.5 rounded-full bg-as-brand-cobalt"
                      />
                      <span className="ml-1 font-mono text-[11px] font-semibold text-zinc-300">
                        Badge.tsx
                      </span>
                    </div>
                    <CopyButton
                      text={tsxSnippet}
                      label="Copy TSX"
                      variant="primary"
                      className="h-7 rounded-md border-white/15 bg-as-brand-red px-2.5 text-[11px] font-bold text-white hover:bg-as-brand-red-hover"
                    />
                  </div>
                  <pre className="overflow-x-auto px-4 py-4 font-mono text-xs leading-relaxed text-zinc-100 sm:text-[13px]">
                    <code>
                      <span className="text-red-400">import</span>{" "}
                      <span className="text-zinc-300">{"{ "}</span>
                      <span className="font-bold text-white">
                        {active.componentName}
                      </span>
                      <span className="text-zinc-300">{" }"}</span>{" "}
                      <span className="text-red-400">from</span>{" "}
                      <span className="text-blue-300">&quot;anistix&quot;</span>;
                      {"\n\n"}
                      <span className="text-red-400">export function</span>{" "}
                      <span className="text-white">Badge</span>() {"{"}
                      {"\n"}
                      {"  "}
                      <span className="text-red-400">return</span>{" "}
                      <span className="text-zinc-300">&lt;</span>
                      <span className="font-bold text-blue-300">
                        {active.componentName}
                      </span>{" "}
                      <span className="text-zinc-200">size</span>=
                      <span className="text-zinc-300">{"{"}</span>
                      <span className="font-bold text-red-300">{size}</span>
                      <span className="text-zinc-300">{"}"}</span>{" "}
                      <span className="text-zinc-300">/&gt;;</span>
                      {"\n"}
                      {"}"}
                    </code>
                  </pre>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-as-text-faint">
                  Pack: {active.pack}
                </span>
                <Link
                  href="/stickers"
                  className="group inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-as-text-strong hover:text-as-brand-cobalt"
                >
                  <span>Open full workbench</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Right: Live Interactive Stage */}
            <div className="flex flex-col p-6 sm:p-8 lg:col-span-6">
              {/* Stage Mode Switcher */}
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-as-text-faint">
                  Live stage
                </span>
                <div
                  role="group"
                  aria-label="Preview stage background"
                  className="inline-flex rounded-lg border border-as-line bg-as-well p-0.5 in-[.dark]:border-white/15"
                >
                  {STAGE_MODES.map((mode) => {
                    const isActive = stage === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setStage(mode.id)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                          isActive
                            ? "bg-as-brand-cobalt text-white"
                            : "text-as-text hover:text-as-text-strong"
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sticker Display Well */}
              <div
                className={`mt-4 flex min-h-56 flex-1 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#09090b] p-6 transition-colors duration-200 in-[.dark]:border-white/18 ${STAGE_CLASSES[stage]}`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.88, rotate: 4 }}
                    transition={SPRING}
                  >
                    <ActiveSticker size={size} aria-label={active.label} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Size Slider */}
              <div className="mt-5 flex items-center gap-3">
                <label
                  htmlFor="dropin-size-slider"
                  className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-wider text-as-text-faint"
                >
                  Size
                </label>
                <input
                  id="dropin-size-slider"
                  type="range"
                  min={72}
                  max={180}
                  step={4}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="h-2 flex-1 cursor-pointer accent-as-brand-red"
                />
                <span className="w-12 shrink-0 text-right font-mono text-xs font-bold text-as-text-strong">
                  {size}px
                </span>
              </div>

              {/* Quick Sticker Switcher */}
              <div
                role="group"
                aria-label="Choose preview sticker"
                className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {DEMO_STICKERS.map((item) => {
                  const isActive = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveId(item.id)}
                      className={`cursor-pointer truncate rounded-xl border-2 px-2.5 py-2 text-xs font-extrabold tracking-tight transition-colors ${
                        isActive
                          ? "border-[#09090b] bg-as-brand-red text-white in-[.dark]:border-white/25"
                          : "border-as-line bg-as-well/70 text-as-text-strong hover:border-as-brand-cobalt in-[.dark]:border-white/12 in-[.dark]:hover:border-blue-400"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
