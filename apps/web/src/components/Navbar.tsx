import { Link } from "react-router-dom";

// Top navigation. Brand wordmark uses the Grand Hotel cursive (loaded in
// index.html) — the Instagram-logo-style accent used sparingly. Auth
// buttons are placeholders until the user-management module ships.
export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-ink-900/80 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-brand text-3xl text-white leading-none tracking-tight">
            Linkly
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          <a href="#pricing" className="hover:text-white transition">
            Pricing
          </a>
          <a href="#features" className="hover:text-white transition">
            Features
          </a>
          <a href="#roadmap" className="hover:text-white transition">
            Roadmap
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            disabled
            title="Coming soon"
            className="text-sm text-slate-400 hover:text-slate-200 disabled:cursor-not-allowed transition"
          >
            Log in
          </button>
          <button
            disabled
            title="Coming soon"
            className="text-sm font-medium px-3 py-1.5 rounded-md bg-brand-600 text-white hover:bg-brand-500 disabled:bg-brand-600/40 disabled:text-brand-100 disabled:cursor-not-allowed transition"
          >
            Get started
          </button>
        </div>
      </div>
    </header>
  );
}
