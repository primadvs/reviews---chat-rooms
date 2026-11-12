import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-24">
      <div className="wrap py-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Image
                src="/ranty.png"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <span className="font-display text-3xl">RentRant</span>
            </div>
            <p className="mt-4 text-white/70 leading-relaxed">
              The rental world runs on reviews for everything except the one thing
              that matters most. The landlord. We&apos;re fixing that.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-14 gap-y-2.5">
            <span className="eyebrow text-yellow col-span-2 mb-1">Wander off to</span>
            <Link href="/how-it-works" className="text-white/80 hover:text-yellow font-semibold">
              How it works
            </Link>
            <Link href="/reviews" className="text-white/80 hover:text-yellow font-semibold">
              Reviews
            </Link>
            <Link href="/renting" className="text-white/80 hover:text-yellow font-semibold">
              Renting by city
            </Link>
            <Link href="/renters-rights" className="text-white/80 hover:text-yellow font-semibold">
              Renters&apos; rights
            </Link>
            <Link href="/rooms" className="text-white/80 hover:text-yellow font-semibold">
              Rooms
            </Link>
            <Link href="/for-landlords" className="text-white/80 hover:text-yellow font-semibold">
              For landlords
            </Link>
            <Link href="/about" className="text-white/80 hover:text-yellow font-semibold">
              About
            </Link>
            <Link href="/#waitlist" className="text-white/80 hover:text-yellow font-semibold">
              Get early access
            </Link>
          </nav>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-white/55">
          <p>© 2026 RentRant. Rent with your eyes open.</p>
          <p className="font-mono">Reviews are tenants&apos; own opinions.</p>
        </div>
      </div>
    </footer>
  );
}
