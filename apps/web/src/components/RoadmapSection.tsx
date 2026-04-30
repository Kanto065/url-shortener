// Roadmap — features the user has called out for future work. Each item
// has a status (`shipped` | `next` | `planned`) and a short note.
//
// When a feature ships, flip its status to "shipped" and (optionally)
// move it to a "Recently shipped" section.

const items: {
  title: string;
  status: "shipped" | "next" | "planned";
  body: string;
}[] = [
  {
    title: "URL shortening",
    status: "shipped",
    body: "POST /shorten with Postgres + Redis + Cloudflare KV.",
  },
  {
    title: "Edge redirects",
    status: "shipped",
    body: "Cloudflare Worker serves 302s globally with sub-second latency.",
  },
  {
    title: "User accounts & sign-in",
    status: "next",
    body: "Email/password and OAuth. Each user owns their links and can manage them.",
  },
  {
    title: "Admin module",
    status: "next",
    body: "Per-user management, link moderation, abuse takedowns, and global metrics.",
  },
  {
    title: "Subscriptions",
    status: "planned",
    body: "Free tier with sensible limits; paid tiers for custom domains, higher quotas, analytics.",
  },
  {
    title: "Smart deep linking",
    status: "planned",
    body: "Tap a YouTube/Instagram/Twitter short link on mobile and the native app opens — fall back to web on desktop.",
  },
  {
    title: "Click analytics",
    status: "planned",
    body: "Per-link click counts, geo distribution, referrers — powered by Cloudflare Analytics Engine.",
  },
  {
    title: "Custom domains",
    status: "planned",
    body: "Bring your own domain (e.g. s.yourbrand.com) and route it through the same edge worker.",
  },
];

const statusStyles = {
  shipped: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  next: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  planned: "bg-slate-500/15 text-slate-300 border-slate-500/30",
} as const;

const statusLabels = {
  shipped: "Live",
  next: "Up next",
  planned: "Planned",
} as const;

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="max-w-6xl mx-auto px-6 py-20">
      <div className="max-w-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Roadmap
        </h2>
        <p className="mt-3 text-slate-400 leading-relaxed">
          What's live today and what's next. The platform is designed to grow
          into a full product — auth, admin, billing, and smart deep linking
          all sit on top of the same edge-first core.
        </p>
      </div>

      <ul className="mt-10 grid sm:grid-cols-2 gap-4">
        {items.map((it) => (
          <li
            key={it.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-white font-semibold">{it.title}</h3>
              <span
                className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${statusStyles[it.status]}`}
              >
                {statusLabels[it.status]}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">{it.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
