import { useState, FormEvent } from "react";
import { shortenUrl, type ShortenResponse } from "../lib/api";
import ResultCard from "./ResultCard";

// The hero-embedded shorten form. State machine:
//   idle  → submitting → success | error
// On success we keep the input populated so the user can see what they
// pasted next to the result.
export default function ShortenForm() {
  const [input, setInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ShortenResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);

    const trimmed = input.trim();
    if (!trimmed) {
      setError("Paste a URL to shorten.");
      return;
    }

    // Cheap client-side guard. The API does the same check authoritatively.
    try {
      const u = new URL(trimmed);
      if (u.protocol !== "http:" && u.protocol !== "https:") {
        setError("Only http(s) URLs are supported.");
        return;
      }
    } catch {
      setError("That doesn't look like a valid URL.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await shortenUrl(trimmed);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form
        onSubmit={onSubmit}
        className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl bg-white/5 border border-white/10 shadow-2xl shadow-brand-500/10 backdrop-blur"
      >
        <input
          type="url"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="https://your-very-long-url.example.com/some/path"
          className="flex-1 px-4 py-3 rounded-xl bg-transparent text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-brand-500/50"
          aria-label="Long URL"
        />
        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:bg-brand-600/50 disabled:cursor-not-allowed text-white font-medium transition shadow-lg shadow-brand-500/30"
        >
          {submitting ? "Shortening…" : "Shorten"}
        </button>
      </form>

      {error && (
        <p
          role="alert"
          className="mt-3 text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-md px-3 py-2"
        >
          {error}
        </p>
      )}

      {result && <ResultCard result={result} />}
    </div>
  );
}
