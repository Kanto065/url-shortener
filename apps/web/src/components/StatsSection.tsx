// Four-card metric strip. The first card is filled red (matches inApp's
// hero metric treatment) and the rest sit on the dark surface with subtle
// borders. Numbers are aspirational targets — the worker hot path is
// genuinely sub-50ms p95 on Cloudflare; the others reflect the deployment
// (no ads, Cloudflare's published 99.9% uptime, ~300 PoPs).

const stats = [
  { value: "<50ms", label: "Average redirect time", highlight: true },
  { value: "0", label: "Ads on your links. Ever." },
  { value: "99.9%", label: "Uptime on Cloudflare edge" },
  { value: "300+", label: "Edge locations worldwide" },
];

export default function StatsSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <p className="section-num mb-6">02</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className={
              s.highlight
                ? "rounded-2xl p-6 bg-brand-600 text-white"
                : "rounded-2xl p-6 bg-ink-800 border border-white/5"
            }
          >
            <p
              className={`text-3xl sm:text-4xl font-bold tracking-tight ${
                s.highlight ? "text-white" : "text-white"
              }`}
            >
              {s.value}
            </p>
            <p
              className={`mt-2 text-sm ${
                s.highlight ? "text-white/80" : "text-slate-400"
              }`}
            >
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
