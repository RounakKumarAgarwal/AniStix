import { FaqSection } from "@/components/FaqSection";

const FAQS = [
  {
    q: "How do I install and use AniStix in React or Next.js?",
    a: 'Install the package with pnpm add anistix (or npm i anistix), then import any sticker by name such as import { Jinx } from "anistix". It supports React 18+ and Next.js App Router with tree-shakeable ESM exports.',
  },
  {
    q: "Can I customize sticker size and animation speed?",
    a: "Yes. Pass size (in pixels) and className to any sticker component, or use the interactive preview on the Stickers page to tweak size, stage background, and CSS animation speed.",
  },
  {
    q: "Can I copy TSX or download raw SVG files?",
    a: "Every sticker card on the Stickers page lets you copy a ready-to-use TSX snippet in one click. Vector stickers also support direct .svg file download.",
  },
  {
    q: "Why is AniStix so lightweight?",
    a: "AniStix ships as tree-shakeable ESM with sideEffects: false and no external runtime dependencies. Only the stickers you actually import are bundled into your app, using lightweight inline SVGs and compressed WebP assets.",
  },
  {
    q: "Does AniStix work with Next.js Server Components and SSR?",
    a: "Yes. Every sticker is a pure functional React component with no browser-only globals, so you can render them directly inside Next.js App Router Server Components without hydration mismatches.",
  },
  {
    q: "Is AniStix free for personal and commercial projects?",
    a: "Yes. AniStix is open-source under the MIT License and free to use in personal, open-source, and commercial React applications.",
  },
];

export function HomeFaqSection() {
  return (
    <section id="faq" className="relative scroll-mt-24 text-as-text-strong">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6 flex items-center justify-center gap-2.5 sm:mb-8 sm:gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 28 20"
            className="h-3.5 w-5 shrink-0 text-as-brand-red sm:h-4 sm:w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          >
            <path d="M4 4l10 12" />
            <path d="M16 2l8 12" />
          </svg>
          <h2 className="text-balance text-center text-2xl font-black uppercase tracking-tight text-as-text-strong sm:text-4xl">
            Common Questions
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 28 20"
            className="h-3.5 w-5 shrink-0 text-as-brand-cobalt sm:h-4 sm:w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          >
            <path d="M24 4L14 16" />
            <path d="M12 2L4 14" />
          </svg>
        </div>

        <FaqSection items={FAQS} />
      </div>
    </section>
  );
}
