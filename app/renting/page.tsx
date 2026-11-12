import type { Metadata } from "next";
import Link from "next/link";
import { CITIES } from "../cities";

export const metadata: Metadata = {
  title: "Renting by city: UK landlord reviews · RentRant",
  description:
    "Landlord and letting-agent reviews across the UK, city by city. Pick your city and read the rants before you sign.",
  alternates: { canonical: "/renting" },
  openGraph: {
    title: "Renting by city: UK landlord reviews",
    description:
      "Landlord and letting-agent reviews across the UK, city by city. Read the rants before you sign.",
    url: "/renting",
    images: ["/og.png"],
  },
};

export default function RentingIndex() {
  return (
    <>
      <section className="wrap pt-14 pb-10 md:pt-20">
        <p className="eyebrow text-ink-soft rise rise-1">Across the UK</p>
        <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-6xl mt-4 max-w-3xl rise rise-2">
          Renting by <span className="marker">city</span>.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-2xl rise rise-3">
          Pick your city and read what the last tenants went through. We open
          area by area, so if yours is quiet, get on the list and drag it up the
          queue.
        </p>
      </section>

      <section className="wrap pb-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CITIES.map((c) => (
            <Link key={c.slug} href={`/renting/${c.slug}`} className="torn h-full group">
              <div className="p-6 h-full flex flex-col">
                <p className="eyebrow text-muted">{c.region}</p>
                <h2 className="font-display text-2xl mt-2 group-hover:underline decoration-yellow decoration-[3px] underline-offset-2">
                  {c.name}
                </h2>
                <p className="mt-2 text-ink-soft leading-relaxed grow line-clamp-3">
                  {c.intro}
                </p>
                <span className="mt-4 font-semibold text-ink">
                  {c.name} landlord reviews →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
