import type { Metadata } from "next";
import { DropInPreviewSection } from "@/components/DropInPreviewSection";
import { FaqSection } from "@/components/FaqSection";
import { HeroSection } from "@/components/HeroSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";

export const metadata: Metadata = {
  title: "AniStix | Expressive Anime & Y2K Stickers for React",
  description:
    "Drop 62 expressive anime, manga, and Y2K streetwear stickers directly into React and Next.js. Tree-shakeable ESM components with live TSX copy and SVG export.",
  keywords: [
    "AniStix",
    "anime stickers for React",
    "y2k stickers",
    "manga ui",
    "react sticker components",
    "nextjs svg stickers",
    "streetwear web design",
  ],
  openGraph: {
    title: "AniStix | Expressive Anime & Y2K Stickers for React",
    description:
      "Drop 62 expressive anime, manga, and Y2K streetwear stickers directly into React and Next.js.",
  },
};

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

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      {/* Band 1: ANISTIX Sticker Playground Showcase */}
      <ShowcaseSection />

      {/* Band 2: Live Drop-in React Code & Preview */}
      <DropInPreviewSection />

      {/* Band 3: 5xl Dark Blue — Sponsor */}
      <section
        id="sponsor"
        className="mx-auto w-full max-w-5xl scroll-mt-24 px-4 py-10 sm:px-6"
      >
        <div className="rounded-3xl border-2 border-[#09090b] bg-[#1e40af] px-6 py-10 text-white sm:px-10 sm:py-14 in-[.dark]:border-white/20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">
                Sponsors
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#dbeafe]">
                Support AniStix and get your brand featured on our website. Become a sponsor and reach a community of React and Next.js developers.
              </p>
            </div>

            <div className="grid w-full shrink-0 grid-cols-1 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="https://x.com/holyarsenic"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center rounded-xl border-2 border-[#09090b] bg-white px-4 text-xs font-extrabold uppercase tracking-wider text-[#09090b] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97] sm:w-auto"
              >
                DM @holyarsenic on X
              </a>
              <a
                href="mailto:ayushsoni98877@gmail.com?subject=Sponsor%20AniStix"
                className="inline-flex h-10 w-full items-center justify-center rounded-xl border-2 border-[#09090b] bg-[#09090b] px-4 text-xs font-extrabold uppercase tracking-wider text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-as-brand-red active:scale-[0.97] sm:w-auto"
              >
                Email us
              </a>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((slot) => (
              <a
                key={slot}
                href="https://x.com/holyarsenic"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Available sponsorship slot — DM @holyarsenic on X"
                className="group relative flex h-34 flex-col items-center justify-center gap-2.5 rounded-2xl p-4 text-center text-white transition-transform duration-150 ease-out hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98]"
              >
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 size-full text-white/85 group-hover:text-white"
                >
                  <rect
                    x="1.5"
                    y="1.5"
                    width="calc(100% - 3px)"
                    height="calc(100% - 3px)"
                    rx="15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="6 8"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="relative flex size-9 items-center justify-center rounded-full text-lg font-bold text-white transition-transform duration-150 ease-out group-hover:scale-110">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 40"
                    className="pointer-events-none absolute inset-0 size-full text-white/85 group-hover:text-white"
                  >
                    <circle
                      cx="20"
                      cy="20"
                      r="18.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="4 6"
                      strokeLinecap="round"
                    />
                  </svg>
                  +
                </span>
                <span className="text-xs font-bold tracking-tight text-[#eef2ff] group-hover:text-white">
                  Your brand here
                </span>
              </a>
            ))}
          </div>

          <div className="mt-8 border-t border-[#3b82f6] pt-5 text-xs font-medium text-[#dbeafe]">
            <p>Get your logo featured on our homepage and a shoutout on X.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section on normal canvas background */}
      <section id="faq" className="relative scroll-mt-24 text-as-text-strong">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14">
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
            <h2 className="text-balance text-center text-3xl font-black uppercase tracking-tight text-as-text-strong sm:text-4xl">
              Common Questions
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

          <FaqSection items={FAQS} />
        </div>
      </section>
    </div>
  );
}
