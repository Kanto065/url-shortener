export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        <p>© {new Date().getFullYear()} Linkly. Built on the edge.</p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Kanto065/url-shortener"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition"
          >
            GitHub
          </a>
          <span className="text-slate-600">·</span>
          <span>Powered by Cloudflare Workers + Railway</span>
        </div>
      </div>
    </footer>
  );
}
