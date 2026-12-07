import type { Metadata } from "next";
import Link from "next/link";
import LandlordForm from "../components/LandlordForm";

export const metadata: Metadata = {
  title: "For landlords, coming soon · RentRant",
  description:
    "Landlord listings are coming to RentRant. Advertise to renters who can see your real reviews. Register to be first when it opens in your area.",
};

export default function ForLandlords() {
  return (
    <section className="wrap pt-14 pb-16 md:pt-20">
      <div className="grid lg:grid-cols-[1.05fr_minmax(320px,430px)] gap-10 lg:gap-14 items-center">
        <div>
          <div className="flex items-center gap-3 flex-wrap rise rise-1">
            <p className="eyebrow text-ink-soft">For landlords &amp; agents</p>
            <span className="plate !bg-lime text-xs">Coming soon</span>
          </div>
          <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-[3.6rem] mt-4 rise rise-2">
            Landlord listings are <span className="marker">on the way.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-xl rise rise-3">
            RentRant is launching tenant-side first. Soon, good landlords and agents
            will be able to advertise to renters who can see their real reviews, and
            let their reputation do the selling. Register now and we&apos;ll tell you
            the moment it opens in your area. Founding landlords list free.
          </p>
          <p className="mt-5 text-ink-soft max-w-xl rise rise-3">
            <strong>One promise up front:</strong> advertising will buy visibility,
            never reviews. Your rating stays whatever your tenants say. We don&apos;t
            touch it.
          </p>
        </div>

        <div className="w-full rise rise-4">
          <LandlordForm />
        </div>
      </div>

      <div className="mt-12 rise rise-4">
        <Link href="/" className="btn btn-ghost">← Back to RentRant</Link>
      </div>
    </section>
  );
}
