import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-32 text-center">
      <p className="text-sm uppercase tracking-wider text-brand-300">404</p>
      <h1 className="mt-3 text-4xl font-bold text-white">Page not found</h1>
      <p className="mt-3 text-slate-400">
        That route doesn't exist yet. If you're looking for a short link,
        head to the worker URL — short codes are served from there.
      </p>
      <Link
        to="/"
        className="inline-block mt-8 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium transition"
      >
        Back to home
      </Link>
    </section>
  );
}
