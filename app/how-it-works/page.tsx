import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReviewCard from "../components/ReviewCard";
import { ARCHETYPES, REVIEWS } from "../data";

export const metadata: Metadata = {
  title: "How it works — RentRant",
  description:
    "Look up an address, read past tenants' reviews, and leave your own. Here's exactly how RentRant works, for readers and ranters alike.",
};

const readerSteps = [
  {
    n: "1",
    t: "Search the address",
    d: "Street, flat number or postcode — whatever you've got. We match it to the exact property, not just the street.",
  },
  {
    n: "2",
    t: "Read every rant",
    d: "Past tenants tell you what really happened: the deposit, the repairs, the damp, the dodgy clauses, and the landlord's type.",
  },
  {
    n: "3",
    t: "Decide with your eyes open",
    d: "Sign, negotiate, or walk away — knowing what the brochure and the agent were never going to tell you.",
  },
];

const writerSteps = [
  {
    n: "1",
    t: "Pick their vibe",
    d: "Start by sorting your landlord into a type. It sets the tone and tells the next tenant what they're dealing with at a glance.",
  },
  {
    n: "2",
    t: "Add the receipts",
    d: "Drop in screenshots of the messages, the lease clause, the “final warning” about your houseplants. Evidence makes a rant land.",
  },
  {
    n: "3",
    t: "Rate it and publish",
    d: "Give a star rating, write how it actually went, and post it to the address. Takes two minutes. Helps the next lot for years.",
  },
];

export default function HowItWorks() {
  return (
    <>
      {/* Header */}
      <section className="wrap pt-14 pb-10 md:pt-20">
        <p className="eyebrow text-ink-soft rise rise-1">The whole thing, start to finish</p>
        <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-6xl mt-4 max-w-3xl rise rise-2">
          Two minutes to write.{" "}
          <span className="marker">Years</span> of warning the next tenant.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-2xl rise rise-3">
          RentRant works two ways: you read what happened at a place before you
          sign, and you tell the truth about your own landlord on the way out.
          Here&apos;s both sides.
        </p>
      </section>

      {/* Reader flow */}
      <section className="wrap py-12">
        <div className="hairline pb-4 mb-10 flex items-baseline gap-3">
          <span className="plate !bg-yellow text-sm">For renters</span>
          <h2 className="font-display text-2xl sm:text-3xl">Looking a place up</h2>
        </div>
        <ol className="grid md:grid-cols-3 gap-6">
          {readerSteps.map((s) => (
            <li key={s.n} className="torn h-full">
              <div className="p-6 h-full flex flex-col">
                <span className="plate text-xl w-fit !rounded-full !px-3.5 !bg-yellow">{s.n}</span>
                <h3 className="font-display text-2xl mt-4">{s.t}</h3>
                <p className="mt-2 text-ink-soft leading-relaxed">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Writer flow */}
      <section className="bg-paper-deep border-y-2 border-ink">
        <div className="wrap py-14 md:py-20">
          <div className="pb-4 mb-10 border-b-2 border-ink flex items-baseline gap-3">
            <span className="plate !bg-lime text-sm">For ranters</span>
            <h2 className="font-display text-2xl sm:text-3xl">Leaving a review</h2>
          </div>
          <ol className="grid md:grid-cols-3 gap-6">
            {writerSteps.map((s) => (
              <li key={s.n} className="torn h-full">
                <div className="p-6 h-full flex flex-col">
                  <span className="plate text-xl w-fit !rounded-full !px-3.5 !bg-lime">{s.n}</span>
                  <h3 className="font-display text-2xl mt-4">{s.t}</h3>
                  <p className="mt-2 text-ink-soft leading-relaxed">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Vibe picker preview */}
          <div className="mt-12">
            <p className="eyebrow text-ink-soft">Step one, up close</p>
            <h3 className="font-display text-2xl sm:text-3xl mt-3">What vibe is your landlord?</h3>
            <div className="mt-6 flex flex-wrap gap-4">
              {ARCHETYPES.map((a) => (
                <div key={a.slug} className="torn">
                  <div className="px-4 py-3 flex items-center gap-3">
                    <Image src={a.img} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
                    <span className="font-display text-lg">{a.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What you'll see */}
      <section className="wrap py-14 md:py-20">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
          <div>
            <p className="eyebrow text-ink-soft">What a rant looks like</p>
            <h2 className="font-display text-3xl sm:text-4xl mt-3">
              Honest, specific, and tied to a real front door.
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Every review is pinned to one address and one landlord type, with a
              star rating and the full story. No vague star-dumps, no fake
              five-stars from the letting agent&apos;s cousin.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Pinned to the exact property — flat number and all",
                "A landlord type so you know the pattern instantly",
                "The whole story, written by someone who lived there",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-ink-soft">
                  <Tick />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="max-w-md w-full justify-self-center lg:justify-self-end">
            <ReviewCard review={REVIEWS[0]} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="wrap pb-6">
        <div className="torn torn--ink">
          <div className="p-8 sm:p-12 text-center">
            <h2 className="font-display text-3xl sm:text-5xl text-white">
              Got a landlord story? The internet&apos;s listening.
            </h2>
            <div className="mt-7 flex flex-wrap gap-3 justify-center">
              <Link href="/#waitlist" className="btn btn-yellow">Get early access</Link>
              <Link href="/reviews" className="btn btn-ghost !text-white !border-white hover:!bg-white hover:!text-ink">
                Read the rants first
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Tick() {
  return (
    <span className="shrink-0 mt-0.5 grid place-items-center h-6 w-6 rounded-full bg-lime border-2 border-ink">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12.5l5 5L20 6.5" />
      </svg>
    </span>
  );
}
