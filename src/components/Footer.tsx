"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Package } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

const FOOTER_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 26,
  mass: 0.85,
};

export function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="relative z-10 mt-auto w-full pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-6">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl">
            {/* Top Flame Artwork */}
            <div className="relative w-full overflow-hidden">
              <Image
                src="/footer-anistix-fire.webp"
                alt="AniStix flames"
                width={2172}
                height={290}
                unoptimized
                className="pointer-events-none block h-auto w-full select-none"
              />
            </div>

            {/* Solid Red Editorial Body */}
            <div className="relative z-10 -mt-px bg-[#d0231e] px-4 pt-5 pb-6 text-[#fafaf9] min-[360px]:px-5 sm:px-8 sm:pt-7 sm:pb-8 lg:px-10">
            {/* Upper Level: Statement + Left-Aligned Links */}
            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-12 md:items-start">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={FOOTER_SPRING}
                className="min-w-0 md:col-span-6 lg:col-span-7"
              >
                <h2 className="max-w-md text-balance text-3xl font-black uppercase leading-[0.94] tracking-tight text-[#fafaf9] sm:text-4xl lg:text-5xl">
                  Let&apos;s make something cool.
                </h2>

                <div className="mt-4">
                  <motion.a
                    href="https://x.com/holyarsenic"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 3 }}
                    transition={FOOTER_SPRING}
                    className="group inline-flex items-center gap-1.5 border-b-2 border-[#fafaf9] pb-0.5 text-sm font-black uppercase tracking-[0.12em] text-[#fafaf9] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fafaf9]"
                  >
                    <span>Reach Out on X</span>
                    <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...FOOTER_SPRING, delay: 0.06 }}
                className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-8 md:col-span-6 lg:col-span-5"
              >
                <div>
                  <h3 className="text-xs font-black uppercase tracking-[0.16em] text-[#fafaf9] underline decoration-[#fafaf9]/45 decoration-2 underline-offset-4">
                    Explore
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm font-bold text-[#fafaf9]">
                    <li>
                      <Link
                        href="/stickers"
                        className="inline-block transition-transform duration-150 hover:translate-x-1 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fafaf9]"
                      >
                        Stickers
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/#sponsor"
                        className="inline-block transition-transform duration-150 hover:translate-x-1 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fafaf9]"
                      >
                        Sponsors
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/#faq"
                        className="inline-block transition-transform duration-150 hover:translate-x-1 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fafaf9]"
                      >
                        FAQ
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-black uppercase tracking-[0.16em] text-[#fafaf9] underline decoration-[#fafaf9]/45 decoration-2 underline-offset-4">
                    Connect
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm font-bold text-[#fafaf9]">
                    <li>
                      <a
                        href="https://x.com/holyarsenic"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 transition-transform duration-150 hover:translate-x-1 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fafaf9]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="size-3.5 fill-current"
                          aria-hidden="true"
                        >
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                        <span>Twitter / X</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/holyarsenic/AniStix"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 transition-transform duration-150 hover:translate-x-1 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fafaf9]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="size-3.5 fill-current"
                          aria-hidden="true"
                        >
                          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                        </svg>
                        <span>GitHub</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.npmjs.com/package/anistix"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 transition-transform duration-150 hover:translate-x-1 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fafaf9]"
                      >
                        <Package className="size-3.5" aria-hidden="true" />
                        <span>npm</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* Subtle Horizontal Divider */}
            <div className="my-6 border-t border-black/20" />

            {/* Lower Level: Left Editorial Signature + Right Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...FOOTER_SPRING, delay: 0.1 }}
              className="flex flex-col justify-between gap-x-6 gap-y-4 sm:flex-row sm:flex-wrap sm:items-end"
            >
              <Link
                href="/"
                className="inline-block w-fit max-w-full text-[clamp(2.25rem,13vw,3rem)] font-black uppercase leading-[0.82] tracking-tighter text-[#fafaf9] sm:text-6xl lg:text-7xl"
              >
                ANISTIX
              </Link>

              <div className="flex min-w-0 flex-col items-start gap-1 text-xs font-bold text-[#fafaf9] sm:ml-auto sm:items-end sm:text-right">
                <p>Expressive anime stickers for the web.</p>
                <p className="font-mono text-[11px] font-semibold tracking-tight text-[#fafaf9]">
                  &copy; 2026 AniStix &middot; MIT License
                </p>
              </div>
            </motion.div>
          </div>
        </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
