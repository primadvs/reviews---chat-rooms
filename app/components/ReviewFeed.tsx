"use client";

import { useState } from "react";
import ReviewCard from "./ReviewCard";
import { REVIEWS } from "../data";

type Filter = "all" | "good" | "bad";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Everything" },
  { key: "good", label: "Loved it · 4★+" },
  { key: "bad", label: "Avoid · 2★ & under" },
];

export default function ReviewFeed() {
  const [filter, setFilter] = useState<Filter>("all");

  const shown = REVIEWS.filter((r) => {
    if (filter === "good") return r.stars >= 4;
    if (filter === "bad") return r.stars <= 2;
    return true;
  });

  return (
    <div>
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter reviews">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={active}
              className={`plate text-sm transition-colors ${
                active ? "!bg-ink !text-white" : "hover:!bg-paper-deep"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {shown.map((r, i) => (
          <ReviewCard key={`${filter}-${i}`} review={r} />
        ))}
      </div>

      {shown.length === 0 && (
        <p className="mt-10 text-ink-soft">No reviews match that filter yet.</p>
      )}
    </div>
  );
}
