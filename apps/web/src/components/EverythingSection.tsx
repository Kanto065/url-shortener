// "Everything you need, nothing you don't" — 8-cell feature grid that
// reuses inApp's narrative. Each cell carries a `status` so we can show
// the user what's live vs coming, instead of overstating the product.

type Status = "live" | "soon";

const features: { title: string; desc: string; status: Status; glyph: string }[] = [
  {
    title: "Deep linking",
    desc: "Links open in native apps — YouTube, Spotify, Twitter/X, Reddit and more.",
    status: "live",
    glyph: "深",
  },
  {
    title: "Bio pages",
    desc: "Premium templates. Upload images, customise — your digital identity.",
    status: "soon",
    glyph: "頁",
  },
  {
    title: "Analytics",
    desc: "Country, city, device, browser, OS, referrer. Know exactly who clicks.",
    status: "soon",
    glyph: "計",
  },
  {
    title: "Custom domains",
    desc: "Use your own domain — go yourdomain.com instead of free shorteners.",
    status: "soon",
    glyph: "域",
  },
  {
    title: "Team management",
    desc: "Invite editors and viewers. Manage links together without sharing passwords.",
    status: "soon",
    glyph: "団",
  },
  {
    title: "QR codes",
    desc: "Generate and download QR codes for any link. Works offline.",
    status: "soon",
    glyph: "码",
  },
  {
    title: "Smart features",
    desc: "Password protection, link expiry, scheduled activation, geo redirects.",
    status: "soon",
    glyph: "智",
  },
  {
    title: "No lock-in",
    desc: "Export all your data as CSV anytime. Cancel your plan in two clicks.",
    status: "live",
    glyph: "由",
  },
];

export default function EverythingSection() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-20">
      <p className="section-num mb-3">05</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
        Everything you need,{" "}
        <span className="text-brand-500">nothing you don't</span>
      </h2>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="relative rounded-2xl border border-white/10 bg-ink-800/60 p-5 hover:border-brand-500/40 transition"
          >
            <div className="flex items-start justify-between">
              <h3 className="text-white font-semibold">{f.title}</h3>
              {/* Pan-Asian CJK glyph as a tonal accent — read as decoration,
                  not as a heading. Each glyph hints at the feature's meaning
                  but stays subtle in the corner. */}
              <span
                aria-hidden
                className="text-2xl text-white/15 leading-none"
              >
                {f.glyph}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              {f.desc}
            </p>
            {f.status === "soon" && (
              <span className="mt-3 inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400">
                Coming soon
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
