import ShortenForm from "./ShortenForm";

// Numbered "Try it now" section — left column has the small heading, right
// column has the live form. Layout mirrors the inApp narrative.
export default function TryItSection() {
  return (
    <section
      id="try"
      className="border-y border-white/5 bg-ink-800/40"
    >
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10 items-start">
        <div>
          <p className="section-num mb-3">01</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Try it now
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Paste any URL — supported apps will open natively on mobile,
            desktop falls back to web.
          </p>
        </div>
        <div className="md:col-span-2">
          <ShortenForm />
        </div>
      </div>
    </section>
  );
}
