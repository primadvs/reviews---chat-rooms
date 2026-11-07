import Image from "next/image";
import Link from "next/link";
import AddressSearch from "./components/AddressSearch";
import ReviewCard from "./components/ReviewCard";
import WaitlistForm from "./components/WaitlistForm";
import { ARCHETYPES, REVIEWS } from "./data";

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden">
        <div className="wrap pt-14 pb-16 md:pt-20 md:pb-24 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-6 items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-ink-soft rise rise-1">
              The tenant&apos;s background check
            </p>
            <h1 className="font-display text-[2.75rem] leading-[0.95] sm:text-6xl lg:text-[4.3rem] mt-4 rise rise-2">
              Know your landlord{" "}
              <span className="marker">before</span> you sign.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-xl rise rise-3">
              Look up any address and read what the last tenants actually went
              through. The deposit games, the phantom repairs, the genuinely
              lovely ones. Then leave your own landlord the review they earned.
            </p>
            <p className="mt-4 text-base sm:text-lg text-ink-soft max-w-xl rise rise-3">
              Renting, or renting it out?{" "}
              <Link
                href="/rooms"
                className="font-semibold text-ink underline decoration-yellow decoration-[3px] underline-offset-2 hover:decoration-ink"
              >
                The Rooms
              </Link>{" "}
              are open to both sides. Tenants and landlords at the same table.
              Reviews stay tenants-only.
            </p>

            <div className="mt-8 max-w-xl rise rise-4">
              <AddressSearch />
            </div>
          </div>

          {/* Mascot */}
          <div className="relative hidden lg:block justify-self-end">
            <div className="absolute inset-0 -z-10 translate-x-6 translate-y-2">
              <div className="torn torn--yellow h-[280px] w-[280px] rounded-[40px] rotate-3" />
            </div>
            <Image
              src="/ranty.png"
              alt="Ranty, the RentRant mascot, waving"
              width={360}
              height={360}
              className="w-[330px] h-[330px] object-contain bob drop-shadow-[6px_8px_0_rgba(22,21,15,0.12)]"
              priority
            />
          </div>
        </div>
        <div className="hairline" />
      </section>

      {/* ---------------- HOW IT WORKS (sequence) ---------------- */}
      <section className="wrap py-16 md:py-20">
        <header className="flex items-end justify-between gap-6 flex-wrap">
          <h2 className="font-display text-3xl sm:text-4xl">
            Three taps, no login required to read
          </h2>
          <Link href="/how-it-works" className="btn btn-ghost !py-2.5">
            See the full flow →
          </Link>
        </header>

        <ol className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            {
              n: "1",
              t: "Search the address",
              d: "Type any street, flat or postcode. We pull up everything tenants have said about that exact front door.",
            },
            {
              n: "2",
              t: "Read the rants",
              d: "Real reviews from people who actually lived there. The repairs, the deposit, the clauses, the vibe.",
            },
            {
              n: "3",
              t: "Leave your own",
              d: "Moving on? Rate your landlord, pick their type, and warn the next tenant. Screenshots welcome.",
            },
          ].map((s) => (
            <li key={s.n} className="torn h-full">
              <div className="p-6 h-full flex flex-col">
                <span className="plate text-xl w-fit !rounded-full !px-3.5 !bg-yellow">
                  {s.n}
                </span>
                <h3 className="font-display text-2xl mt-4">{s.t}</h3>
                <p className="mt-2 text-ink-soft leading-relaxed">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------------- ARCHETYPES ---------------- */}
      <section className="bg-paper-deep hairline border-t-2 border-ink">
        <div className="wrap py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow text-ink-soft">Step one of every review</p>
            <h2 className="font-display text-3xl sm:text-4xl mt-3">
              What&apos;s their vibe?
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Every landlord gets sorted into a type. It&apos;s the fastest way
              to know what you&apos;re walking into. And the most satisfying way
              to file a complaint.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {ARCHETYPES.map((a) => (
              <article key={a.slug} className="torn">
                <div className="p-5 sm:p-6 flex items-center gap-5">
                  <Image
                    src={a.img}
                    alt={a.name}
                    width={120}
                    height={120}
                    className="h-24 w-24 sm:h-28 sm:w-28 object-contain shrink-0"
                  />
                  <div>
                    <h3 className="font-display text-2xl">{a.name}</h3>
                    <p className="mt-1.5 text-ink-soft leading-snug">{a.blurb}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FEATURED REVIEWS ---------------- */}
      <section className="wrap py-16 md:py-20">
        <header className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p className="eyebrow text-ink-soft">Fresh off the doormat</p>
            <h2 className="font-display text-3xl sm:text-4xl mt-3">
              Rants from real front doors
            </h2>
          </div>
          <Link href="/reviews" className="btn btn-ghost !py-2.5">
            Read all reviews →
          </Link>
        </header>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.slice(0, 3).map((r, i) => (
            <ReviewCard key={i} review={r} />
          ))}
        </div>
      </section>

      {/* ---------------- WAITLIST ---------------- */}
      <section id="waitlist" className="wrap pb-6 scroll-mt-24">
        <div className="torn torn--yellow">
          <div className="p-6 sm:p-10 lg:p-12 grid lg:grid-cols-[1fr_minmax(320px,430px)] gap-8 lg:gap-12 items-center">
            <div className="max-w-xl">
              <p className="eyebrow text-ink/70">Launching campus by campus</p>
              <h2 className="font-display text-3xl sm:text-5xl text-ink mt-3">
                Be first on your campus.
              </h2>
              <p className="mt-4 text-lg text-ink/80">
                RentRant opens one area at a time, starting where the most
                renters are waiting. Tell us where you rent and we&apos;ll bring
                it to you first. Free for tenants, always.
              </p>
            </div>
            <div className="w-full">
              <WaitlistForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
