"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const SAMPLE = [
  "Mary Place Stores, 47 Mary Pl, London W11 4PL",
  "55 Harley Street, Flat A, London W1G 8QR",
  "12 Bethnal Green Rd, London E2 6DG",
  "8 Dale Street, Manchester M1 1JW",
  "23 Leith Walk, Edinburgh EH6 5DX",
  "4 Cardiff Road, Cardiff CF10 1GA",
  "19 Park Row, Leeds LS1 5JF",
  "60 Bold Street, Liverpool L1 4EA",
];

export default function AddressSearch() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  const matches = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return SAMPLE.filter((a) => a.toLowerCase().includes(t)).slice(0, 5);
  }, [q]);

  function choose(addr: string) {
    setPicked(addr);
    setQ(addr);
    setOpen(false);
  }

  return (
    <div className="w-full">
      <div className="torn torn-soft">
        <div className="p-2 sm:p-2.5">
          <label htmlFor="addr" className="sr-only">
            Search an address
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <span
                aria-hidden
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              >
                <SearchIcon />
              </span>
              <input
                id="addr"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setOpen(true);
                  setPicked(null);
                }}
                onFocus={() => setOpen(true)}
                placeholder="Search an address…"
                autoComplete="off"
                className="w-full bg-transparent pl-12 pr-4 py-3.5 text-lg font-semibold placeholder:text-muted placeholder:font-normal outline-none"
              />

              {open && matches.length > 0 && (
                <ul className="absolute left-0 right-0 top-[calc(100%+10px)] z-20 bg-card border-[2.5px] border-ink rounded-xl overflow-hidden shadow-[5px_5px_0_0_rgba(22,21,15,1)]">
                  {matches.map((a) => (
                    <li key={a}>
                      <button
                        type="button"
                        onClick={() => choose(a)}
                        className="w-full text-left px-4 py-3 text-[0.98rem] text-ink-soft hover:bg-lime/60 hover:text-ink border-b border-black/5 last:border-0"
                      >
                        {a}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => matches[0] && choose(matches[0])}
              className="btn btn-primary shrink-0 sm:px-7"
            >
              Look it up
            </button>
          </div>
        </div>
      </div>

      {/* Result teaser */}
      <div className="mt-4 min-h-[44px]">
        {picked ? (
          <div className="torn inline-block max-w-full rise">
            <div className="px-4 py-3 flex items-center gap-3">
              <span className="text-2xl bob inline-block" aria-hidden>
                👀
              </span>
              <p className="text-ink-soft">
                There&apos;s a rant waiting at this address.{" "}
                <Link href="/reviews" className="font-bold underline decoration-yellow decoration-[3px] underline-offset-2 hover:text-ink">
                  Read it →
                </Link>
              </p>
            </div>
          </div>
        ) : (
          <p className="eyebrow text-muted">
            Try: Mary Pl · Harley Street · Bethnal Green
          </p>
        )}
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  );
}
