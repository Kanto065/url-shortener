import { useState } from "react";

// Pricing — three tiers, mid card highlighted as "Popular" with the red
// fill (matches inApp's emphasis). Currency toggle is illustrative; the
// actual conversions are static placeholders until billing is wired up.

type Currency = "BDT" | "USD" | "JPY";

const tiers = [
  {
    name: "Free",
    prices: { BDT: "৳0", USD: "$0", JPY: "¥0" },
    period: "/forever",
    features: [
      "5 links",
      "Basic analytics",
      "1 bio template",
      "QR codes",
    ],
    cta: "Get started",
    available: true,
  },
  {
    name: "Pro",
    prices: { BDT: "৳299", USD: "$3.49", JPY: "¥499" },
    period: "/mo",
    discount: "50% off",
    features: [
      "50 links",
      "All features",
      "All bio templates",
      "Custom domains",
    ],
    cta: "Choose Pro",
    popular: true,
    available: false,
  },
  {
    name: "Business",
    prices: { BDT: "৳999", USD: "$11.99", JPY: "¥1,599" },
    period: "/mo",
    discount: "50% off",
    features: [
      "Unlimited links",
      "Team management",
      "All bio templates",
      "Dedicated support",
    ],
    cta: "Choose Business",
    available: false,
  },
] as const;

export default function PricingSection() {
  const [currency, setCurrency] = useState<Currency>("BDT");

  return (
    <section id="pricing" className="bg-ink-800/40 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <p className="section-num mb-3">07</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Simple, transparent pricing
        </h2>

        <div className="mt-6 inline-flex rounded-lg border border-white/10 bg-ink-900 p-1 text-sm">
          {(["BDT", "USD", "JPY"] as Currency[]).map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={
                currency === c
                  ? "px-3 py-1 rounded-md bg-brand-600 text-white"
                  : "px-3 py-1 text-slate-400 hover:text-white transition"
              }
            >
              {c === "BDT" ? "৳ BDT" : c === "USD" ? "$ USD" : "¥ JPY"}
            </button>
          ))}
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {tiers.map((t) => {
            const isPopular = "popular" in t && t.popular;
            return (
              <div
                key={t.name}
                className={
                  isPopular
                    ? "relative rounded-2xl bg-ink-900 border-2 border-brand-500 p-6"
                    : "relative rounded-2xl bg-ink-900 border border-white/10 p-6"
                }
              >
                {isPopular && (
                  <span className="absolute -top-3 right-6 px-2 py-0.5 rounded-full bg-brand-600 text-white text-[10px] uppercase tracking-wider">
                    Popular
                  </span>
                )}
                <p className="text-white font-semibold">{t.name}</p>
                {"discount" in t && t.discount && (
                  <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider bg-brand-600/15 text-brand-300 border border-brand-500/30">
                    {t.discount}
                  </span>
                )}
                <p className="mt-4">
                  <span className="text-4xl font-bold text-white">
                    {t.prices[currency]}
                  </span>
                  <span className="text-slate-500 text-sm ml-1">{t.period}</span>
                </p>
                <ul className="mt-5 space-y-2 text-sm text-slate-400">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="text-brand-400 mt-0.5">·</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  disabled={!t.available}
                  className={
                    isPopular
                      ? "mt-6 w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium disabled:bg-brand-600/40 disabled:cursor-not-allowed transition"
                      : "mt-6 w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium disabled:cursor-not-allowed transition"
                  }
                  title={!t.available ? "Coming soon" : undefined}
                >
                  {t.available ? t.cta : "Coming soon"}
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-brand-300">
          View full pricing →
        </p>
      </div>
    </section>
  );
}
