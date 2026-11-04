"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/reviews", label: "Reviews" },
  { href: "/rooms", label: "Rooms" },
  { href: "/for-landlords", label: "For landlords" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/92 backdrop-blur-sm hairline">
      <nav className="wrap flex items-center justify-between h-16 md:h-[72px]">
        {/* Wordmark + mascot */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/ranty.png"
            alt="Ranty, the RentRant mascot"
            width={44}
            height={44}
            className="h-9 w-9 md:h-11 md:w-11 object-contain"
            priority
          />
          <span className="font-display text-2xl md:text-[1.7rem] tracking-tight">
            RentRant
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3.5 py-2 rounded-lg text-[0.95rem] font-semibold transition-colors ${
                  active
                    ? "bg-ink text-white"
                    : "text-ink-soft hover:text-ink hover:bg-paper-deep"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link href="/#waitlist" className="btn btn-yellow ml-3 !py-2.5 !px-4 text-[0.95rem]">
            Get early access
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid place-items-center h-11 w-11 -mr-2 rounded-lg"
        >
          <span className="relative block w-6 h-[14px]">
            <span
              className={`absolute left-0 h-[2.5px] w-6 bg-ink rounded-full transition-all ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-[2.5px] w-6 bg-ink rounded-full transition-all ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-[2.5px] w-6 bg-ink rounded-full transition-all ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden hairline bg-paper">
          <div className="wrap py-4 flex flex-col gap-1">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-lg text-lg font-semibold ${
                    active ? "bg-ink text-white" : "text-ink hover:bg-paper-deep"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link
              href="/#waitlist"
              onClick={() => setOpen(false)}
              className="btn btn-yellow mt-2 w-full"
            >
              Get early access
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
