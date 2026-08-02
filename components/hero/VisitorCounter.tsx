"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/visitors", { method: "POST" })
      .then((res) => res.json())
      .then((data: { count: number | null }) => {
        if (typeof data.count === "number") {
          setCount(data.count);
        }
      })
      .catch(() => setCount(null));
  }, []);

  if (count === null) return null;

  return (
    <div
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1.5 font-mono text-xs text-neutral-400"
      title="Unique visitors"
      aria-label={`${count.toLocaleString()} unique visitors`}
    >
      <Eye size={14} className="text-neutral-500" aria-hidden="true" />
      <span>{count.toLocaleString()}</span>
    </div>
  );
}
