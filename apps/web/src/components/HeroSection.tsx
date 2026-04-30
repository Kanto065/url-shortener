import StatusPill from "./StatusPill";

// Hero — bold left-aligned headline, two CTAs, and a square Asian-art
// panel on the right. The art is Hokusai's "Red Fuji" (public domain via
// Wikimedia) — a recognisable pan-Asian icon and a clean tonal match for
// the dark/red palette. Swap the `src` to swap the visual without
// touching the layout.
const HERO_ART =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Red_Fuji_southern_wind_clear_morning.jpg/800px-Red_Fuji_southern_wind_clear_morning.jpg";

export default function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-12 pb-20">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="section-num mb-4">Link management, perfected</p>
          <StatusPill />
          <h1 className="mt-5 text-5xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05]">
            Smart links that{" "}
            <span className="text-brand-500">open apps directly</span>
          </h1>
          <p className="mt-5 max-w-xl text-slate-400 leading-relaxed">
            Redirect in under 50ms. Hand off to native apps automatically —
            YouTube, Spotify, Twitter/X, Reddit and more. All from one
            tiny edge-first stack.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#try"
              className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium transition shadow-lg shadow-brand-500/20"
            >
              Start for free
            </a>
            <a
              href="#pricing"
              className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition"
            >
              See pricing →
            </a>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            No credit card. Free tier available.
          </p>
        </div>

        <div className="relative">
          {/* Soft red halo behind the art panel — the "rising sun" motif. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 blur-3xl bg-brand-600/20 rounded-full"
          />
          <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-ink-800">
            <img
              src={HERO_ART}
              alt="Red Fuji by Katsushika Hokusai"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <p className="mt-2 text-[10px] uppercase tracking-wider text-slate-600 text-right">
            赤富士 — Hokusai
          </p>
        </div>
      </div>
    </section>
  );
}
