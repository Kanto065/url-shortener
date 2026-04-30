// Final CTA — sits on its own dark band so the page ends with a clear
// call to action like the inApp layout.
export default function CTASection() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-brand-900/20 to-transparent"
      />
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Ready to make your{" "}
          <span className="font-brand text-5xl sm:text-6xl text-brand-400 align-baseline">
            links work harder
          </span>
          ?
        </h2>
        <a
          href="#try"
          className="inline-block mt-8 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium transition shadow-lg shadow-brand-500/20"
        >
          Start for free
        </a>
        <p className="mt-3 text-xs text-slate-500">
          No credit card. No ads. No tracking on us.
        </p>
      </div>
    </section>
  );
}
