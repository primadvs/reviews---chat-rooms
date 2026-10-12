import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — RentRant",
  description:
    "Renting is the biggest cheque you write with the least information. RentRant is how tenants finally compare notes.",
};

const beliefs = [
  {
    t: "A review belongs to a door",
    d: "Not a rumour, not a Facebook group that scrolls away. Every rant is pinned to one real address so it's still there when the next tenant goes looking.",
  },
  {
    t: "Good landlords should get the credit",
    d: "This isn't a wall of hate. The brilliant ones — the Christmas-Eve-boiler-fixers — finally get a place to be recommended by name.",
  },
  {
    t: "Tenants talk. Now it scales.",
    d: "You'd text a mate “don't take that flat.” RentRant is that text, for every renter who comes after you.",
  },
  {
    t: "Free for tenants. Forever.",
    d: "The people with the least power in the deal shouldn't pay to see the truth. Reading and writing reviews is free, full stop.",
  },
];

export default function About() {
  return (
    <>
      {/* Header */}
      <section className="wrap pt-14 pb-10 md:pt-20">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div>
            <p className="eyebrow text-ink-soft rise rise-1">Why we built this</p>
            <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-[3.6rem] mt-4 rise rise-2">
              Renting is the biggest cheque you write with the{" "}
              <span className="marker">least</span> information.
            </h1>
          </div>
          <div className="hidden lg:flex justify-self-end">
            <Image
              src="/ranty.png"
              alt=""
              width={240}
              height={240}
              className="h-56 w-56 object-contain bob"
            />
          </div>
        </div>
      </section>

      {/* The why */}
      <section className="bg-paper-deep border-y-2 border-ink">
        <div className="wrap py-14 md:py-20 max-w-3xl">
          <div className="space-y-5 text-lg sm:text-xl text-ink-soft leading-relaxed">
            <p>
              You can read a hundred reviews before buying a £9 phone case. You
              can see a restaurant&apos;s hygiene rating from the pavement. But
              hand over a grand a month and a deposit the size of a small car,
              and you&apos;re flying blind — trusting a glossy listing and a
              letting agent whose job is to get you to sign.
            </p>
            <p>
              Meanwhile the last tenant knew everything. They knew the boiler
              died every winter, that the deposit was never coming back, that
              &ldquo;quiet professional building&rdquo; meant a landlord who let
              himself in unannounced. And then they moved out, and all of it
              walked out of the door with them.
            </p>
            <p className="text-ink font-semibold">
              RentRant catches that knowledge before it disappears — and pins it
              to the front door, where the next tenant will actually find it.
            </p>
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="wrap py-14 md:py-20">
        <h2 className="font-display text-3xl sm:text-4xl max-w-2xl">
          What we&apos;re stubborn about
        </h2>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {beliefs.map((b) => (
            <article key={b.t} className="torn h-full">
              <div className="p-6 sm:p-7 h-full">
                <h3 className="font-display text-2xl">{b.t}</h3>
                <p className="mt-3 text-ink-soft leading-relaxed">{b.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Fairness */}
      <section className="wrap pb-14">
        <div className="torn">
          <div className="p-7 sm:p-9">
            <p className="eyebrow text-ink-soft">Keeping it fair</p>
            <h2 className="font-display text-2xl sm:text-3xl mt-3">
              Honest means honest in both directions.
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed max-w-3xl">
              Reviews are tenants&apos; own opinions of their own experience.
              Landlords can&apos;t pay to bury a bad one, and they can&apos;t buy
              a good one either. Anything that crosses into abuse or clearly
              isn&apos;t a genuine tenancy can be reported and comes down. The
              goal isn&apos;t revenge — it&apos;s a rental market where telling
              the truth is finally worth something.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="wrap pb-6">
        <div className="torn torn--ink">
          <div className="p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <h2 className="font-display text-3xl sm:text-4xl text-white max-w-xl">
              Rent with your eyes open.
            </h2>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/#waitlist" className="btn btn-yellow">Get early access</Link>
              <Link href="/reviews" className="btn btn-ghost !text-white !border-white hover:!bg-white hover:!text-ink">
                Browse reviews
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
