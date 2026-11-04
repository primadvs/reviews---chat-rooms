import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LandlordForm from "../components/LandlordForm";

export const metadata: Metadata = {
  title: "For landlords — RentRant",
  description:
    "Good landlords have nothing to hide. Advertise to renters who can see your real reviews — and let your reputation do the selling.",
};

const points = [
  {
    t: "Your reviews are your advert",
    d: "Renters already check landlords before they sign. If yours are good, that's the most convincing ad money can't buy — we just put it in front of the right people.",
  },
  {
    t: "Reach tenants who are actually looking",
    d: "Not a billboard to the whole internet — renters searching your exact area, ready to move, who want a landlord they can trust.",
  },
  {
    t: "Stand out from the Deposit Goblins",
    d: "When the market's full of horror stories, being a visibly decent landlord is a genuine edge. Wear it.",
  },
];

export default function ForLandlords() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pt-14 pb-10 md:pt-20">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div>
            <p className="eyebrow text-ink-soft rise rise-1">For landlords &amp; agents</p>
            <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-[3.6rem] mt-4 rise rise-2">
              Good landlords have <span className="marker">nothing</span> to hide.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-xl rise rise-3">
              RentRant is where renters check a landlord before they sign. Advertise
              your properties to tenants who can see your real reviews — and let your
              reputation do the selling.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 rise rise-4">
              <Link href="#register" className="btn btn-primary">Get listed early</Link>
              <Link href="/reviews" className="btn btn-ghost">See how reviews work →</Link>
            </div>
          </div>
          <div className="hidden lg:flex justify-self-end">
            <Image
              src="/characters/perfect-landlord.png"
              alt=""
              width={280}
              height={280}
              className="h-64 w-64 object-contain bob"
            />
          </div>
        </div>
        <div className="hairline mt-10" />
      </section>

      {/* Value props */}
      <section className="wrap py-14 md:py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {points.map((p) => (
            <article key={p.t} className="torn h-full">
              <div className="p-6 h-full">
                <h2 className="font-display text-2xl">{p.t}</h2>
                <p className="mt-3 text-ink-soft leading-relaxed">{p.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* The firewall — trust */}
      <section className="bg-paper-deep border-y-2 border-ink">
        <div className="wrap py-12 md:py-16 max-w-3xl">
          <p className="eyebrow text-ink-soft">The deal, straight</p>
          <h2 className="font-display text-2xl sm:text-3xl mt-3">
            Advertising buys visibility — never reviews.
          </h2>
          <p className="mt-4 text-lg text-ink-soft leading-relaxed">
            Let&apos;s be clear, because it&apos;s the whole point: paying to advertise
            gets you seen. It does <strong>not</strong> let you edit, hide, or buy a
            single review. Your rating is whatever your tenants say it is — we don&apos;t
            touch it, and we never will. That&apos;s exactly why a good one here is worth
            something.
          </p>
        </div>
      </section>

      {/* Founding offer + form */}
      <section id="register" className="wrap py-14 md:py-20 scroll-mt-20">
        <div className="grid lg:grid-cols-[1fr_minmax(320px,430px)] gap-10 lg:gap-14 items-center">
          <div className="max-w-xl">
            <span className="plate !bg-lime text-xs">Founding landlords</span>
            <h2 className="font-display text-3xl sm:text-5xl mt-4">
              List free while we launch your area.
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              We&apos;re opening one area at a time. Register now and you&apos;re first in
              line when RentRant goes live where you let — listed free as a founding
              landlord, before there&apos;s any fee. Prove you&apos;re one of the good
              ones early, and the good tenants come to you.
            </p>
          </div>
          <div className="w-full">
            <LandlordForm />
          </div>
        </div>
      </section>
    </>
  );
}
