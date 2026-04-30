// "Collect feedback with forms" — coming-soon teaser. A simple visual
// mock of a feedback form sits on the left, copy + field-type pills on
// the right. The form is presentational only.

const fieldTypes = [
  "Text",
  "Email",
  "Number",
  "Star Rating",
  "Dropdown",
  "Radio",
  "Checkbox",
];

export default function FormsSection() {
  return (
    <section className="bg-ink-800/40 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="rounded-2xl border border-white/10 bg-ink-900 p-6">
          <p className="text-xs uppercase tracking-wider text-slate-500 mb-3">
            Feedback Form
          </p>
          <label className="block text-xs text-slate-400 mb-1">Your name</label>
          <div className="h-9 rounded-md bg-white/5 border border-white/10 mb-4" />
          <label className="block text-xs text-slate-400 mb-1">Rating</label>
          <div className="flex gap-1 mb-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`text-lg ${i < 4 ? "text-brand-400" : "text-slate-600"}`}
              >
                ★
              </span>
            ))}
          </div>
          <label className="block text-xs text-slate-400 mb-1">Feedback</label>
          <div className="h-20 rounded-md bg-white/5 border border-white/10 mb-4" />
          <button
            disabled
            className="w-full py-2 rounded-md bg-brand-600 text-white text-sm font-medium cursor-not-allowed"
          >
            Submit
          </button>
        </div>

        <div>
          <p className="section-num mb-3">04</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Collect feedback{" "}
            <span className="font-brand text-4xl sm:text-5xl text-brand-400">
              with forms
            </span>
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            Build custom forms — feedback, surveys, contact. Get a shareable
            URL, all responses in a clean table with CSV export.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {fieldTypes.map((f) => (
              <span
                key={f}
                className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-slate-300"
              >
                {f}
              </span>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3">
            <button
              disabled
              className="px-4 py-2 rounded-xl bg-brand-600/40 text-brand-100 border border-brand-500/30 text-sm font-medium cursor-not-allowed"
            >
              Create a form
            </button>
            <span className="text-xs uppercase tracking-wider text-slate-500">
              Coming soon
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
