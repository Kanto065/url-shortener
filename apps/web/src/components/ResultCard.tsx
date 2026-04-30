import { useState } from "react";
import type { ShortenResponse } from "../lib/api";

// Renders the result of a successful shorten. The "Copy" button uses the
// async clipboard API; we show a brief "Copied!" affordance for 1.2s.
export default function ResultCard({ result }: { result: ShortenResponse }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(result.short_url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // Clipboard API can be blocked (insecure context, denied permission).
      // Falling through silently is fine — the link is still selectable.
    }
  }

  return (
    <div className="mt-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
      <p className="text-xs uppercase tracking-wider text-emerald-300/80 mb-2">
        Short URL ready
      </p>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <a
          href={result.short_url}
          target="_blank"
          rel="noreferrer"
          className="flex-1 font-mono text-base sm:text-lg text-white hover:text-brand-400 break-all"
        >
          {result.short_url}
        </a>
        <div className="flex gap-2">
          <button
            onClick={copy}
            className="px-3 py-2 text-sm rounded-md bg-white/10 hover:bg-white/20 text-white transition"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
          <a
            href={result.short_url}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 text-sm rounded-md bg-brand-600 hover:bg-brand-500 text-white transition"
          >
            Visit
          </a>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-400 break-all">
        <span className="text-slate-500">Original: </span>
        {result.long_url}
      </p>
      <p className="mt-1 text-xs text-slate-500">
        Code: <span className="font-mono text-slate-300">{result.code}</span>
      </p>
    </div>
  );
}
