import Link from "next/link";

export function BrowseStickersSection() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-2 pb-12 sm:px-6 sm:pb-16">
      <div className="flex flex-col justify-between gap-6 rounded-3xl border-2 border-[#09090b] bg-as-surface px-6 py-8 sm:flex-row sm:items-center sm:px-10 sm:py-10 in-[.dark]:border-white/20 in-[.dark]:bg-[#12121a]">
        <div>
          <h2 className="mt-1.5 text-2xl font-black uppercase tracking-tight text-as-text-strong sm:text-3xl">
            Explore all 62 stickers
          </h2>
        </div>

        <Link
          href="/stickers"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-[#09090b] bg-as-brand-red px-6 text-xs font-extrabold uppercase tracking-wider text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-as-brand-red-hover active:scale-[0.97] in-[.dark]:border-white/20"
        >
          <span>Browse Stickers</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
