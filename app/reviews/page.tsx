import type { Metadata } from "next";
import Link from "next/link";
import AddressSearch from "../components/AddressSearch";
import ReviewFeed from "../components/ReviewFeed";

export const metadata: Metadata = {
  title: "Reviews — RentRant",
  description:
    "Real reviews of real landlords, pinned to real addresses. Search a place or browse the latest rants.",
};

export default function Reviews() {
  return (
    <>
      <section className="wrap pt-14 pb-10 md:pt-20">
        <p className="eyebrow text-ink-soft rise rise-1">Straight from the tenants</p>
        <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-6xl mt-4 max-w-3xl rise rise-2">
          Real landlords. Real addresses.{" "}
          <span className="marker">Real</span> receipts.
        </h1>
        <p className="mt-6 text-lg text-ink-soft max-w-2xl rise rise-3">
          Hunt down a specific property, or just scroll and wince. These are a
          handful of sample rants to show the shape of it — your city&apos;s are
          waiting in the app.
        </p>

        <div className="mt-8 max-w-xl rise rise-4">
          <AddressSearch />
        </div>
      </section>

      <section className="wrap py-8 md:py-12">
        <ReviewFeed />
      </section>

      <section className="wrap pb-6">
        <div className="torn torn--yellow">
          <div className="p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl text-ink">
                Your landlord not on here yet?
              </h2>
              <p className="mt-3 text-lg text-ink/80 max-w-lg">
                Be the first to set the record straight. It takes two minutes and
                the next tenant will thank you.
              </p>
            </div>
            <Link href="/#waitlist" className="btn btn-primary shrink-0">
              Join the waitlist
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
