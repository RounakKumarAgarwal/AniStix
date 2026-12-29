"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

interface ManagerOption {
  id: PackageManager;
  label: string;
  command: string;
}

const MANAGERS: ManagerOption[] = [
  { id: "pnpm", label: "pnpm", command: "pnpm add anistix" },
  { id: "npm", label: "npm", command: "npm install anistix" },
  { id: "yarn", label: "yarn", command: "yarn add anistix" },
  { id: "bun", label: "bun", command: "bun add anistix" },
];

const USAGE_SNIPPET = `import { Jinx } from "anistix";

export function App() {
  return (
    <Jinx size={120} className="animate-bounce" />
  );
}`;

const SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 28,
  mass: 0.85,
};

function PackageManagerIcon({ id }: { id: PackageManager }) {
  if (id === "npm") {
    return (
      <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-current" aria-hidden="true">
        <path d="M2 2h20v20H2V2zm4 4v12h4V10h4v8h4V6H6z" />
      </svg>
    );
  }
  if (id === "pnpm") {
    return (
      <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-current" aria-hidden="true">
        <path d="M2 2h6v6H2V2zm7 0h6v6H9V2zm7 0h6v6h-6V2zM9 9h6v6H9V9zm7 0h6v6h-6V9zM2 16h6v6H2v-6zm7 0h6v6H9v-6zm7 0h6v6h-6v-6z" />
      </svg>
    );
  }
  if (id === "yarn") {
    return (
      <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M6.5 9.5c3.5 0 7.5 2 11 5" />
        <path d="M8.5 16.5c2-3.5 4.5-6.5 8-8.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4c5 0 8.5 3.3 8.5 7.8 0 4.6-3.8 7.7-8.5 7.7s-8.5-3.1-8.5-7.7C3.5 7.3 7 4 12 4Z" />
      <circle cx="9.5" cy="11.5" r="1" className="fill-current" />
      <circle cx="14.5" cy="11.5" r="1" className="fill-current" />
    </svg>
  );
}

function MinimalCopyButton({
  text,
  ariaLabel,
}: {
  text: string;
  ariaLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.92 }}
      transition={SPRING}
      onClick={handleCopy}
      title={copied ? "Copied!" : ariaLabel}
      aria-label={copied ? "Copied!" : ariaLabel}
      className={`inline-flex size-7.5 shrink-0 cursor-pointer items-center justify-center rounded-lg border ${
        copied
          ? "border-as-brand-cobalt bg-as-brand-cobalt text-white"
          : "border-as-line-faint bg-as-surface text-as-text-strong hover:border-as-brand-cobalt hover:text-as-brand-cobalt in-[.dark]:bg-[#12121a] in-[.dark]:hover:text-blue-400"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <Check className="size-3.5" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <Copy className="size-3.5" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export function InstallationSection() {
  const [manager, setManager] = useState<PackageManager>("pnpm");
  const activeManager =
    MANAGERS.find((item) => item.id === manager) ?? MANAGERS[0];

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="install-usage-heading"
        className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14"
      >
        {/* Centered Heading matching Common Questions */}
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
            id="install-usage-heading"
            className="text-balance text-center text-3xl font-black uppercase tracking-tight text-as-text-strong sm:text-4xl"
          >
            Installation &amp; Usage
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

        {/* Two Rounded Boxes Matching FAQ Surface & Border Language */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* Box 1: Install Anistix */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-as-line/85 bg-as-surface lg:col-span-5 in-[.dark]:border-white/12 in-[.dark]:bg-[#12121a]">
            <div className="bg-as-brand-red px-5 py-3.5 text-white">
              <h3 className="text-sm font-extrabold uppercase tracking-tight">
                Install Anistix
              </h3>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-4 p-5">
              {/* Compact Package Manager Buttons */}
              <div
                role="tablist"
                aria-label="Package manager"
                className="grid w-full grid-cols-4 gap-1.5"
              >
                {MANAGERS.map((item) => {
                  const active = item.id === manager;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING}
                      onClick={() => setManager(item.id)}
                      className={`inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 font-mono text-[11px] font-bold ${
                        active
                          ? "border-as-brand-cobalt bg-as-brand-cobalt text-white"
                          : "border-as-line-faint bg-as-canvas text-as-text hover:border-as-brand-cobalt/50 hover:text-as-text-strong"
                      }`}
                    >
                      <PackageManagerIcon id={item.id} />
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Soft Command Block */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-as-line-faint bg-as-well/55 px-4 py-3">
                <code className="min-w-0 wrap-break-word font-mono text-xs font-semibold text-as-text-strong sm:text-[13px]">
                  <span className="mr-2 select-none text-as-brand-cobalt in-[.dark]:text-blue-400">
                    $
                  </span>
                  {activeManager.command}
                </code>
                <MinimalCopyButton
                  text={activeManager.command}
                  ariaLabel="Copy install command"
                />
              </div>

              <p className="text-xs leading-relaxed text-as-text">
                Customize stickers using{" "}
                <code className="font-mono font-semibold text-as-text-strong">
                  size
                </code>
                ,{" "}
                <code className="font-mono font-semibold text-as-text-strong">
                  width
                </code>
                ,{" "}
                <code className="font-mono font-semibold text-as-text-strong">
                  height
                </code>
                , and{" "}
                <code className="font-mono font-semibold text-as-text-strong">
                  className
                </code>
                .
              </p>
            </div>
          </div>

          {/* Box 2: App.tsx */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-as-line/85 bg-as-surface lg:col-span-7 in-[.dark]:border-white/12 in-[.dark]:bg-[#12121a]">
            <div className="flex items-center justify-between border-b border-as-line-faint px-5 py-3">
              <h3 className="font-mono text-sm font-extrabold tracking-tight text-as-brand-cobalt in-[.dark]:text-blue-400">
                App.tsx
              </h3>
              <MinimalCopyButton
                text={USAGE_SNIPPET}
                ariaLabel="Copy React usage snippet"
              />
            </div>

            <div className="flex flex-1 items-center p-5">
              <pre className="w-full whitespace-pre-wrap wrap-break-word rounded-xl border border-as-line-faint bg-as-well/55 p-4 font-mono text-xs leading-6 text-as-text-strong sm:text-[13px]">
                <code>
                  <span className="text-as-brand-red in-[.dark]:text-rose-400">
                    import
                  </span>{" "}
                  <span>&#123; </span>
                  <span className="text-as-brand-cobalt in-[.dark]:text-sky-400">
                    Jinx
                  </span>
                  <span> &#125; </span>
                  <span className="text-as-brand-red in-[.dark]:text-rose-400">
                    from
                  </span>{" "}
                  <span className="text-amber-700 in-[.dark]:text-amber-300">
                    &quot;anistix&quot;
                  </span>
                  ;{"\n\n"}
                  <span className="text-as-brand-red in-[.dark]:text-rose-400">
                    export function
                  </span>{" "}
                  <span className="text-as-brand-cobalt in-[.dark]:text-sky-300">
                    App
                  </span>
                  () &#123;
                  {"\n  "}
                  <span className="text-as-brand-red in-[.dark]:text-rose-400">
                    return
                  </span>{" "}
                  ({"\n    "}&lt;
                  <span className="text-as-brand-cobalt in-[.dark]:text-sky-400">
                    Jinx
                  </span>{" "}
                  <span className="text-as-text">size</span>=&#123;
                  <span className="text-amber-700 in-[.dark]:text-amber-300">
                    120
                  </span>
                  &#125; <span className="text-as-text">className</span>=
                  <span className="text-amber-700 in-[.dark]:text-amber-300">
                    &quot;animate-bounce&quot;
                  </span>{" "}
                  /&gt;
                  {"\n  "});
                  {"\n"}&#125;
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
