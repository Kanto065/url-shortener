export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-900">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        <p className="font-brand text-2xl text-white leading-none">Linkly</p>
        <div className="flex items-center gap-5 text-xs">
          <a href="#" className="hover:text-white transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition">
            Terms of Service
          </a>
          <a href="#" className="hover:text-white transition">
            Refund Policy
          </a>
          <a href="#" className="hover:text-white transition">
            Delete Account
          </a>
        </div>
        <a
          href="https://github.com/Kanto065/url-shortener"
          target="_blank"
          rel="noreferrer"
          className="text-xs hover:text-white transition"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
