import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddressSearch from "../../components/AddressSearch";
import ReviewCard from "../../components/ReviewCard";
import { CITIES, getCity } from "../../cities";
import { REVIEWS } from "../../data";

type Params = { params: Promise<{ city: string }> };

// The whole page is the city, so there's no param-free "instant" shell to show
// first. Let the route block on its param (it's prerendered per city anyway).
export const instant = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return {};

  const title = `${c.name} landlord reviews & renting guide · RentRant`;
  const description = `Read honest tenant reviews of landlords and letting agents in ${c.name}. Renting in ${c.name}? Check the rants on ${c.areas
    .slice(0, 3)
    .join(", ")} and more before you sign.`;

  return {
    title,
    description,
    alternates: { canonical: `/renting/${c.slug}` },
    openGraph: {
      title: `${c.name} landlord reviews — RentRant`,
      description,
      url: `/renting/${c.slug}`,
      images: ["/og.png"],
    },
  };
}

export default async function CityPage({ params }: Params) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) notFound();

  const cityReviews = REVIEWS.filter((r) => r.town === c.name);
  const otherCities = CITIES.filter((o) => o.slug !== c.slug);

  return (
    <>
      {/* Header */}
      <section className="wrap pt-14 pb-10 md:pt-20">
        <nav className="eyebrow text-muted flex gap-2 rise rise-1" aria-label="Breadcrumb">
          <Link href="/renting" className="hover:text-ink">
            Cities
          </Link>
          <span aria-hidden>/</span>
          <span className="text-ink-soft">{c.name}</span>
        </nav>
        <p className="eyebrow text-ink-soft mt-4 rise rise-1">Renting in {c.region}</p>
        <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-6xl mt-3 max-w-3xl rise rise-2">
          {c.name} landlord <span className="marker">reviews.</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-2xl rise rise-3">{c.intro}</p>

        <div className="mt-8 max-w-xl rise rise-4">
          <AddressSearch />
        </div>
      </section>

      {/* Reviews for this city */}
      <section className="wrap py-10 md:py-14">
        <div className="hairline pb-4 mb-8 flex items-baseline gap-3 flex-wrap">
          <span className="plate !bg-yellow text-sm">Straight from the tenants</span>
          <h2 className="font-display text-2xl sm:text-3xl">
            What renters say in {c.name}
          </h2>
        </div>

        {cityReviews.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cityReviews.map((r, i) => (
                <ReviewCard key={i} review={r} />
              ))}
            </div>
            <div className="mt-8">
              <Link href="/reviews" className="btn btn-ghost">
                Read more rants →
              </Link>
            </div>
          </>
        ) : (
          <div className="torn torn--yellow">
            <div className="p-8 sm:p-10">
              <h3 className="font-display text-2xl sm:text-3xl text-ink">
                No {c.name} rants yet. Be the first.
              </h3>
              <p className="mt-3 text-ink/80 max-w-xl">
                Rented in {c.name}? You already know which landlords to warn
                people about. Leave the review the next tenant wishes they&apos;d
                read.
              </p>
              <Link href="/#waitlist" className="btn btn-primary mt-6">
                Review your {c.name} landlord
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Local detail: areas + universities (real content for SEO + readers) */}
      <section className="bg-paper-deep border-y-2 border-ink">
        <div className="wrap py-14 md:py-16 grid md:grid-cols-2 gap-10">
          <div>
            <p className="eyebrow text-ink-soft">Where people rent</p>
            <h2 className="font-display text-2xl sm:text-3xl mt-3">
              {c.name}&apos;s renting hotspots
            </h2>
            <p className="mt-3 text-ink-soft">
              The streets where flats turn over fastest, and reputations travel
              furthest.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {c.areas.map((a) => (
                <span key={a} className="plate text-sm">
                  {a}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-ink-soft">Studying here?</p>
            <h2 className="font-display text-2xl sm:text-3xl mt-3">
              Student renters, this is for you
            </h2>
            <p className="mt-3 text-ink-soft">
              RentRant opens campus by campus. If you&apos;re at one of these,
              get your area moved up the queue.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {c.universities.map((u) => (
                <span key={u} className="plate !bg-lime text-sm">
                  {u}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Room link */}
      {c.roomId && (
        <section className="wrap py-12">
          <div className="torn">
            <div className="p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <p className="eyebrow text-ink-soft">Happening now</p>
                <h2 className="font-display text-2xl sm:text-3xl mt-2">
                  Renters are talking in the {c.name} room
                </h2>
                <p className="mt-2 text-ink-soft max-w-xl">
                  Reviews tell you what happened. The room tells you what&apos;s
                  happening on {c.name} streets this week.
                </p>
              </div>
              <Link href="/rooms" className="btn btn-yellow shrink-0">
                Open the {c.name} room →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="wrap pb-10">
        <div className="torn torn--ink">
          <div className="p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <h2 className="font-display text-3xl sm:text-4xl text-white max-w-xl">
              Renting in {c.name}? Rent with your eyes open.
            </h2>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/#waitlist" className="btn btn-yellow">
                Get early access
              </Link>
              <Link
                href="/renters-rights"
                className="btn btn-ghost !text-white !border-white hover:!bg-white hover:!text-ink"
              >
                Know your rights
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other cities (internal links) */}
      <section className="wrap pb-14">
        <p className="eyebrow text-ink-soft">Renting elsewhere?</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {otherCities.map((o) => (
            <Link key={o.slug} href={`/renting/${o.slug}`} className="plate text-sm hover:!bg-yellow">
              {o.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
