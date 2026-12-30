export function SponsorsSection() {
  return (
    <section
      id="sponsor"
      className="mx-auto w-full max-w-5xl scroll-mt-24 px-4 py-10 sm:px-6"
    >
      <div className="rounded-3xl border-2 border-[#09090b] bg-[#1e40af] px-4 py-10 text-white sm:px-10 sm:py-14 in-[.dark]:border-white/20">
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

        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {[1, 2, 3, 4, 5, 6].map((slot) => (
            <a
              key={slot}
              href="https://x.com/holyarsenic"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Available sponsorship slot — DM @holyarsenic on X"
              className="group relative flex min-h-34 min-w-0 flex-col items-center justify-center gap-2.5 rounded-2xl p-3 text-center sm:p-4 text-white transition-transform duration-150 ease-out hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98]"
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
  );
}
