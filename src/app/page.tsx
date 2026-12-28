import type { Metadata } from "next";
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

      {/* Band 2: 5xl Dark Blue — Sponsor */}
      <section id="sponsor" className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="rounded-3xl border-2 border-[#09090b] bg-[#1e40af] px-6 py-12 text-white sm:px-10 sm:py-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#bfdbfe]">
                Open Slots · Community Backed
              </span>
              <h2 className="mt-2 text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">
                Sponsors
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#dbeafe]">
                Put your product, dev tool, or brand in front of React &amp; Next.js developers. All slots are currently open — claim a spot and get a shoutout on X.
              </p>
            </div>
            <a
              href="https://x.com/holyarsenic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#09090b] bg-white px-6 text-xs font-black uppercase tracking-wider text-[#09090b] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
            >
              𝕏 Contact on Twitter
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((slot) => (
              <a
                key={slot}
                href="https://x.com/holyarsenic"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-36 flex-col items-center justify-center gap-2 rounded-2xl p-4 text-center text-white transition-transform duration-200 ease-out hover:-rotate-2 hover:scale-[1.03] active:scale-[0.98]"
              >
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 size-full text-white"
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
                <span className="relative flex size-10 items-center justify-center rounded-full font-mono text-xl font-bold text-white transition-transform duration-200 ease-out group-hover:scale-110">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 40"
                    className="pointer-events-none absolute inset-0 size-full text-white"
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
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Your Logo
                </span>
                <span className="relative h-4 overflow-hidden text-[11px] text-[#dbeafe]">
                  <span className="block transition-transform duration-200 ease-out group-hover:-translate-y-4">
                    Slot 0{slot}
                  </span>
                  <span className="block font-mono font-bold text-white transition-transform duration-200 ease-out group-hover:-translate-y-4">
                    Claim →
                  </span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#3b82f6] pt-6 text-xs text-[#dbeafe]">
            <span className="font-mono">
              Includes homepage placement + X / Twitter shoutout
            </span>
            <a
              href="https://x.com/holyarsenic"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-bold text-white hover:underline"
            >
              DM @Holyarsenic on X →
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section on normal canvas background */}
      <section id="faq" className="relative text-as-text-strong">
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
