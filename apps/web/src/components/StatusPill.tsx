import { useEffect, useState } from "react";
import { pingApi } from "../lib/api";

// Lightweight live status indicator. Polls /health on mount and every 30s.
// Three visual states: probing (gray), healthy (green), unreachable (red).
type Status = "probing" | "healthy" | "down";

export default function StatusPill() {
  const [status, setStatus] = useState<Status>("probing");

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const ok = await pingApi();
      if (!cancelled) setStatus(ok ? "healthy" : "down");
    }

    check();
    const id = setInterval(check, 30_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const config = {
    probing: { dot: "bg-slate-400 animate-pulse", label: "Checking…" },
    healthy: { dot: "bg-emerald-400", label: "All systems operational" },
    down: { dot: "bg-red-400", label: "API unreachable" },
  }[status];

  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
      <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}
