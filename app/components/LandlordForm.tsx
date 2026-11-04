"use client";

import { useState } from "react";
import Image from "next/image";

type Status = "idle" | "submitting" | "success" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LandlordForm() {
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [type, setType] = useState<"Landlord" | "Agent">("Landlord");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!area.trim()) {
      setError("Tell us the city or area you let in.");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Reuses the waitlist store: `university` carries the let area, `role`
        // marks this as a landlord/agent lead.
        body: JSON.stringify({ email: email.trim(), university: area.trim(), role: type }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Try again.");
        setStatus("error");
        return;
      }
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
            src="/characters/perfect-landlord.png"
            alt=""
            width={96}
            height={96}
            className="h-20 w-20 object-contain mx-auto bob"
          />
          <h3 className="font-display text-2xl sm:text-3xl mt-3">You&apos;re on the founding list.</h3>
          <p className="mt-2 text-ink-soft">
            We&apos;ll be in touch as RentRant opens in <span className="marker">{area}</span>.
            Founding landlords get listed free while we launch your area.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="torn">
      <form onSubmit={submit} noValidate className="p-5 sm:p-6 space-y-4">
        <fieldset>
          <legend className="eyebrow text-ink-soft mb-1.5">I&apos;m a…</legend>
          <div className="flex gap-2">
            {(["Landlord", "Agent"] as const).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={type === t}
                onClick={() => setType(t)}
                className={`plate text-sm transition-colors ${
                  type === t ? "!bg-ink !text-white" : "hover:!bg-paper-deep"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="ll-email" className="eyebrow text-ink-soft block mb-1.5">
            Email
          </label>
          <input
            id="ll-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-paper border-2 border-ink rounded-lg px-3.5 py-3 font-medium outline-none placeholder:text-muted placeholder:font-normal focus-visible:bg-card"
          />
        </div>

        <div>
          <label htmlFor="ll-area" className="eyebrow text-ink-soft block mb-1.5">
            City or area you let in
          </label>
          <input
            id="ll-area"
            type="text"
            autoComplete="off"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g. Manchester · Leeds · E8"
            className="w-full bg-paper border-2 border-ink rounded-lg px-3.5 py-3 font-medium outline-none placeholder:text-muted placeholder:font-normal focus-visible:bg-card"
          />
        </div>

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
          {status === "submitting" ? "Registering…" : "Get listed early"}
        </button>

        <p className="text-xs text-muted text-center">
          No charge to register interest. Founding landlords list free while we launch your area.
        </p>
      </form>
    </div>
  );
}
