// Supported-apps chip strip. The platforms with a check are the ones our
// redirect worker actually hands off via the OS Universal Link / App Link
// flow today. The "more coming" pill keeps room for the long tail.

const live = ["YouTube", "Spotify", "Twitter / X", "Reddit"];
const planned = ["Instagram", "TikTok", "Amazon", "WhatsApp", "Facebook", "SoundCloud", "Etsy"];

export default function SupportedAppsSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <p className="section-num mb-3">06</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
        Supported apps
      </h2>
      <p className="mt-3 text-slate-400 max-w-2xl leading-relaxed">
        Pan-Asian, global, all in one short link. Tap a Linkly URL on your
        phone and the right app opens — no detour through the browser.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {live.map((name) => (
          <span
            key={name}
            className="px-3 py-1.5 rounded-md bg-ink-800 border border-white/10 text-sm text-white"
          >
            {name}
          </span>
        ))}
        {planned.map((name) => (
          <span
            key={name}
            className="px-3 py-1.5 rounded-md bg-ink-800/60 border border-white/5 text-sm text-slate-500"
            title="Coming soon"
          >
            {name}
          </span>
        ))}
        <span className="px-3 py-1.5 rounded-md bg-brand-600/15 border border-brand-500/30 text-sm text-brand-300">
          + more coming
        </span>
      </div>
    </section>
  );
}
