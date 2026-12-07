"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { UNIVERSITIES } from "../universities";
import { trackWaitlistConversion } from "../lib/gtag";

type Status = "idle" | "submitting" | "success" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [uni, setUni] = useState("");
  const [uniOpen, setUniOpen] = useState(false);
  const [role, setRole] = useState<"Student" | "Renter" | "">("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const uniWrap = useRef<HTMLDivElement>(null);

  const matches = useMemo(() => {
    const t = uni.trim().toLowerCase();
    if (!t) return UNIVERSITIES.slice(0, 6);
    return UNIVERSITIES.filter((u) => u.toLowerCase().includes(t)).slice(0, 6);
  }, [uni]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!uni.trim()) {
      setError("Tell us where you rent so we know where to launch.");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), university: uni.trim(), role }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Try again.");
        setStatus("error");
        return;
      }
      trackWaitlistConversion();
      setStatus("success");
    } catch {
      setError("Couldn't reach the server. Try again in a moment.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="torn">
        <div className="p-6 sm:p-8 text-center">
          <Image
            src="/ranty.png"
            alt=""
            width={96}
            height={96}
            className="h-20 w-20 object-contain mx-auto bob"
          />
          <h3 className="font-display text-2xl sm:text-3xl mt-3">You&apos;re on the list.</h3>
          <p className="mt-2 text-ink-soft">
            We&apos;re launching campus by campus. Every signup for{" "}
            <span className="marker">{uni}</span> pushes it up the queue, so send
            this to everyone you know who rents there.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="torn">
      <form onSubmit={submit} noValidate className="p-5 sm:p-6 space-y-4">
        <div>
          <label htmlFor="wl-email" className="eyebrow text-ink-soft block mb-1.5">
            Email
          </label>
          <input
            id="wl-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={!!error && !EMAIL_RE.test(email.trim())}
            className="w-full bg-paper border-2 border-ink rounded-lg px-3.5 py-3 font-medium outline-none placeholder:text-muted placeholder:font-normal focus-visible:bg-card"
          />
        </div>

        <div ref={uniWrap}>
          <label htmlFor="wl-uni" className="eyebrow text-ink-soft block mb-1.5">
            Where do you rent?
          </label>
          <div className="relative">
            <input
              id="wl-uni"
              type="text"
              autoComplete="off"
              role="combobox"
              aria-expanded={uniOpen}
              aria-controls="wl-uni-list"
              value={uni}
              onChange={(e) => {
                setUni(e.target.value);
                setUniOpen(true);
              }}
              onFocus={() => setUniOpen(true)}
              onBlur={() => window.setTimeout(() => setUniOpen(false), 120)}
              placeholder="Search your university…"
              className="w-full bg-paper border-2 border-ink rounded-lg px-3.5 py-3 font-medium outline-none placeholder:text-muted placeholder:font-normal focus-visible:bg-card"
            />
            {uniOpen && matches.length > 0 && (
              <ul
                id="wl-uni-list"
                role="listbox"
                className="absolute z-20 left-0 right-0 top-[calc(100%+6px)] bg-card border-2 border-ink rounded-xl overflow-hidden shadow-[4px_4px_0_0_var(--ink)]"
              >
                {matches.map((u) => (
                  <li key={u} role="option" aria-selected={u === uni}>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setUni(u);
                        setUniOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-2.5 text-[0.95rem] text-ink-soft hover:bg-lime/60 hover:text-ink border-b border-black/5 last:border-0"
                    >
                      {u}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p className="mt-1.5 text-xs text-muted">
            Not a student? Type your town or city. We open the busiest areas first.
          </p>
        </div>

        <fieldset>
          <legend className="eyebrow text-ink-soft mb-1.5">I&apos;m a… (optional)</legend>
          <div className="flex gap-2">
            {(["Student", "Renter"] as const).map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={role === r}
                onClick={() => setRole((cur) => (cur === r ? "" : r))}
                className={`plate text-sm transition-colors ${
                  role === r ? "!bg-ink !text-white" : "hover:!bg-paper-deep"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="text-sm font-semibold text-red">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-primary w-full disabled:opacity-70"
        >
          {status === "submitting" ? "Joining…" : "Get early access"}
        </button>

        <p className="text-xs text-muted text-center">
          No spam. We&apos;ll only email when RentRant reaches your area.
        </p>
      </form>
    </div>
  );
}
