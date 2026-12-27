"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Star, X } from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
} from "motion/react";

const NAV_LINKS = [
  { href: "/stickers", label: "Stickers" },
  { href: "/#sponsor", label: "Sponsors" },
  { href: "/#faq", label: "FAQ" },
] as const;

const SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 30,
  mass: 0.8,
};

const THEME_CHANGE_EVENT = "anistix-theme-change";

function subscribeTheme(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

function getThemeSnapshot(): boolean {
  return localStorage.getItem("theme") === "dark";
}

function getServerThemeSnapshot(): boolean {
  return false;
}

function formatStat(value: number | null): string {
  if (value === null) return "—";
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return String(value);
}

function MinimalThemeIconButton() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      whileHover={{ scale: 1.08, rotate: dark ? -14 : 14 }}
      whileTap={{ scale: 0.92 }}
      transition={SPRING}
      className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-as-surface text-as-text-strong transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white in-[.dark]:bg-[#14141c] in-[.dark]:text-white"
    >
      <AnimatePresence mode="wait" initial={false}>
        {dark ? (
          <motion.svg
            key="moon"
            viewBox="0 0 24 24"
            initial={{ rotate: -55, opacity: 0, scale: 0.65 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 55, opacity: 0, scale: 0.65 }}
            transition={{ duration: 0.16 }}
            className="size-4 fill-current"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
          </motion.svg>
        ) : (
          <motion.svg
            key="sun"
            viewBox="0 0 24 24"
            initial={{ rotate: 55, opacity: 0, scale: 0.65 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -55, opacity: 0, scale: 0.65 }}
            transition={{ duration: 0.16 }}
            className="size-4 fill-none stroke-current"
            strokeWidth="2.1"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
              strokeLinecap="round"
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stats, setStats] = useState<{
    stars: number | null;
    downloads: number | null;
  }>({ stars: null, downloads: null });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/stats", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (data: { stars?: number | null; downloads?: number | null } | null) => {
          if (!data) return;
          setStats({
            stars: typeof data.stars === "number" ? data.stars : null,
            downloads:
              typeof data.downloads === "number" ? data.downloads : null,
          });
        }
      )
      .catch(() => {
        // Ignore abort / network errors gracefully
      });
    return () => controller.abort();
  }, []);

  const activeRouteHref =
    NAV_LINKS.find((item) => item.href === pathname)?.href ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="anistix-capsule-navbar">
        <header className="pointer-events-none fixed inset-x-0 top-0 z-30 pt-3">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
            className="mx-auto flex max-w-5xl items-center justify-center gap-2.5 px-4 sm:gap-3 sm:px-6"
          >
            {/* First Section: Sculpted Monochrome Brand flowing into Solid Red Nav */}
            <div className="pointer-events-auto flex h-10 items-stretch overflow-hidden rounded-tl-[18px] rounded-bl-[8px] rounded-tr-[8px] rounded-br-[18px] bg-as-surface text-as-text-strong sm:h-11 in-[.dark]:bg-[#14141c] in-[.dark]:text-white">
              <Link
                href="/"
                className="group flex shrink-0 items-center gap-2 pl-3.5 pr-4 text-as-text-strong focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-as-brand-red sm:pl-4 sm:pr-5 in-[.dark]:text-white"
              >
                <Image
                  src="/icon.svg"
                  alt="AniStix logo"
                  width={20}
                  height={20}
                  className="size-5 rounded-xs transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none"
                />
                <span className="text-[13px] font-black uppercase tracking-tight">
                  AniStix
                </span>
              </Link>

              <nav
                aria-label="Primary"
                onMouseLeave={() => setHoveredHref(null)}
                className="hidden items-center gap-1 rounded-tl-[22px] rounded-bl-[4px] bg-as-brand-red pl-4 pr-2.5 text-white sm:flex sm:gap-1 sm:pl-4.5 sm:pr-3"
              >
                {NAV_LINKS.map((link) => {
                  const isCurrentRoute = activeRouteHref === link.href;
                  const isHovered = hoveredHref === link.href;
                  const isHighlighted = isHovered || (!hoveredHref && isCurrentRoute);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      className="relative flex h-7 items-center px-3 text-[13px] font-semibold tracking-normal text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {isHighlighted && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={SPRING}
                          className="absolute inset-0 z-0 rounded-tl-[10px] rounded-br-[10px] rounded-tr-[4px] rounded-bl-[4px] bg-black/22"
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="my-auto mr-1.5 inline-flex size-7 cursor-pointer items-center justify-center rounded-tl-[8px] rounded-br-[8px] rounded-tr-[4px] rounded-bl-[4px] bg-as-brand-red text-white sm:hidden"
              >
                {mobileOpen ? (
                  <X className="size-3.5" />
                ) : (
                  <Menu className="size-3.5" />
                )}
              </button>
            </div>

            {/* Second Section: Complementary Sculpted Electric-Blue Stats & Theme Toggle */}
            <div className="pointer-events-auto flex h-10 shrink-0 items-center gap-3 rounded-tl-[8px] rounded-br-[18px] rounded-tr-[18px] rounded-bl-[8px] bg-as-brand-cobalt pl-3.5 pr-2 text-white sm:h-11 sm:gap-3.5 sm:pl-4 sm:pr-2">
              {/* GitHub Icon + Star Icon + Live Star Count */}
              <motion.a
                href="https://github.com/holyarsenic/AniStix"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository stars"
                whileHover={{ y: -1 }}
                transition={SPRING}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 shrink-0 fill-current text-white"
                  aria-hidden="true"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                <Star className="size-3 shrink-0 fill-white text-white" aria-hidden="true" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={stats.stars ?? "stars-loading"}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.18 }}
                    className="font-mono text-xs font-bold text-white"
                  >
                    {formatStat(stats.stars)}
                  </motion.span>
                </AnimatePresence>
              </motion.a>

              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-white/25 md:inline-block"
              />

              {/* Cumulative npm Downloads */}
              <motion.a
                href="https://www.npmjs.com/package/anistix"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Total npm downloads"
                whileHover={{ y: -1 }}
                transition={SPRING}
                className="hidden items-center gap-1.5 text-xs font-semibold text-white/95 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:inline-flex"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={stats.downloads ?? "dl-loading"}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.18 }}
                    className="font-mono text-xs font-bold text-white"
                  >
                    {formatStat(stats.downloads)}
                  </motion.span>
                </AnimatePresence>
                <span className="whitespace-nowrap">downloads</span>
              </motion.a>

              <MinimalThemeIconButton />
            </div>
          </motion.div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.nav
                aria-label="Mobile"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={SPRING}
                className="pointer-events-auto mx-auto mt-2 flex max-w-5xl flex-col gap-1 rounded-3xl border border-as-line/85 bg-as-surface p-2.5 sm:hidden in-[.dark]:border-white/12 in-[.dark]:bg-[#14141c]"
              >
                {NAV_LINKS.map((link) => {
                  const isCurrentRoute = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        isCurrentRoute
                          ? "bg-as-brand-red/12 text-as-brand-red in-[.dark]:text-red-400"
                          : "text-as-text-strong hover:bg-as-well in-[.dark]:hover:bg-white/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>
      </LayoutGroup>
    </MotionConfig>
  );
}
