// "Bio pages that stand out" — coming-soon teaser, modelled on the inApp
// section but flagged honestly: we don't ship templates yet. The right
// column is a CSS-only mock of a phone-frame preview so we don't need to
// design real assets up front.

const templates = [
  { name: "Basic" },
  { name: "Product Cards" },
  { name: "Leaderboard" },
  { name: "Carousel", featured: true },
  { name: "Bento" },
  { name: "Boutique" },
];

export default function BioPagesSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <p className="section-num mb-3">03</p>
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Bio pages that{" "}
            <span className="font-brand text-4xl sm:text-5xl text-brand-400 align-baseline">
              stand out
            </span>
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            Premium templates — minimal portfolios, product grids, link-in-bio
            for creators. Upload images, customise colours, ship in minutes.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {templates.map((t) => (
              <span
                key={t.name}
                className={
                  t.featured
                    ? "px-3 py-1 rounded-full text-xs bg-brand-600 text-white"
                    : "px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-slate-300"
                }
              >
                {t.name}
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button
              disabled
              className="px-4 py-2 rounded-xl bg-brand-600/40 text-brand-100 border border-brand-500/30 text-sm font-medium cursor-not-allowed"
            >
              Build your bio page
            </button>
            <span className="text-xs uppercase tracking-wider text-slate-500">
              Coming soon
            </span>
          </div>
        </div>

        {/* Phone-frame mock. Pure CSS so it scales cleanly and weighs
            nothing — we'll swap in a real screenshot once templates ship. */}
        <div className="relative flex justify-center">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 blur-3xl bg-brand-600/15 rounded-full"
          />
          <div className="w-64 sm:w-72 aspect-[9/19] rounded-[36px] border border-white/10 bg-gradient-to-br from-amber-700/40 to-rose-900/40 p-3 shadow-2xl">
            <div className="w-full h-full rounded-[28px] bg-ink-900 overflow-hidden flex flex-col items-center pt-8 px-4">
              <div className="w-16 h-16 rounded-full bg-brand-500/40 border border-brand-400/40" />
              <div className="mt-3 h-3 w-24 rounded bg-white/30" />
              <div className="mt-2 h-2 w-32 rounded bg-white/10" />
              <div className="mt-6 w-full space-y-2">
                <div className="h-9 rounded-lg bg-white/8 border border-white/10" />
                <div className="h-9 rounded-lg bg-white/8 border border-white/10" />
                <div className="h-9 rounded-lg bg-brand-600/80" />
                <div className="h-9 rounded-lg bg-white/8 border border-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
