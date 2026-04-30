import { Link } from "react-router-dom";

// Top navigation. The "Sign in" button is intentionally inert — it's a
// placeholder for the future auth module. Wiring it up later means
// replacing the <button> with a <Link to="/login"> and uncommenting the
// route in App.tsx.
export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-[#0b1020]/70 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="inline-flex w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-400 items-center justify-center text-white font-bold">
            L
          </span>
          <span className="font-semibold text-lg text-white tracking-tight">
            Linkly
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          <a href="#features" className="hover:text-white transition">
            Features
          </a>
          <a href="#architecture" className="hover:text-white transition">
            Architecture
          </a>
          <a href="#roadmap" className="hover:text-white transition">
            Roadmap
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            disabled
            title="Coming soon"
            className="text-sm text-slate-400 hover:text-slate-300 disabled:cursor-not-allowed"
          >
            Sign in
          </button>
          <button
            disabled
            title="Coming soon"
            className="text-sm font-medium px-3 py-1.5 rounded-md bg-brand-600/40 text-brand-100 border border-brand-500/30 disabled:cursor-not-allowed"
          >
            Get started
          </button>
        </div>
      </div>
    </header>
  );
}
