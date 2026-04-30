// Static section describing the architecture and what's deployed where.
// All values are hard-coded because they're documentation, not state.

const stack = [
  {
    name: "Edge redirects",
    detail: "Cloudflare Workers (~300 PoPs)",
    desc: "GET /:code reads from KV at the edge and returns a 302 in milliseconds — never touches the origin database.",
    badge: "Cloudflare",
  },
  {
    name: "Write API",
    detail: "Fastify · Node 20 · Railway (Singapore)",
    desc: "POST /shorten validates the URL, allocates a numeric ID via Redis INCR, encodes Base62, persists to Postgres and pushes to KV.",
    badge: "Railway",
  },
  {
    name: "Source of truth",
    detail: "Postgres · Supabase (Tokyo)",
    desc: "Every shortcode → long URL pair lives here. KV and Redis can be rebuilt from this table at any time.",
    badge: "Supabase",
  },
  {
    name: "Counter & cache",
    detail: "Redis · Upstash (Mumbai)",
    desc: "INCR provides atomic, monotonic IDs across multiple write instances. A 30-day cache mirrors hot mappings.",
    badge: "Upstash",
  },
];

export default function ServiceInfoSection() {
  return (
    <section id="architecture" className="max-w-6xl mx-auto px-6 py-20">
      <div className="max-w-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Built for read-heavy traffic
        </h2>
        <p className="mt-3 text-slate-400 leading-relaxed">
          Reads vastly outnumber writes for a URL shortener. So the read path
          runs at Cloudflare's edge with no cold-path database query, while
          writes go through a normal Node service that owns the source of
          truth.
        </p>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 gap-4">
        {stack.map((s) => (
          <div
            key={s.name}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-brand-500/40 transition"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-white font-semibold">{s.name}</h3>
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-500/15 text-brand-300 border border-brand-500/30">
                {s.badge}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 font-mono">{s.detail}</p>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {s.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-black/30 p-6">
        <p className="text-xs uppercase tracking-wider text-slate-500 mb-3">
          Request flow
        </p>
        <pre className="text-xs sm:text-sm text-slate-300 overflow-x-auto leading-6">
          <code>{`POST /shorten            GET /:code
    │                       │
    ▼                       ▼
Fastify (Railway)      Cloudflare Worker
    │                       │
    ├─► Redis INCR  ──┐     │
    │                 │     │
    ├─► Postgres   ◄──┘     │
    │                       │
    └─► Cloudflare KV ◄─────┘
                  302 → long URL`}</code>
        </pre>
      </div>
    </section>
  );
}
