import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, getArticle } from "../articles";

type Params = { params: Promise<{ slug: string }> };

const SITE_URL = "https://rentrant.co.uk";

// The whole page is the article, so there's no param-free shell to show first.
export const instant = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};

  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: { canonical: `/renters-rights/${a.slug}` },
    openGraph: {
      title: a.metaTitle,
      description: a.metaDescription,
      url: `/renters-rights/${a.slug}`,
      type: "article",
      images: ["/og.png"],
    },
  };
}

function Headline({ title, mark }: { title: string; mark?: string }) {
  if (mark && title.includes(mark)) {
    const [before, after] = title.split(mark);
    return (
      <>
        {before}
        <span className="marker">{mark}</span>
        {after}
      </>
    );
  }
  return <>{title}</>;
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const related = a.related
    .map((s) => getArticle(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  // FAQ + breadcrumb structured data → eligible for Google rich results
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Renters' rights", item: `${SITE_URL}/renters-rights` },
        { "@type": "ListItem", position: 2, name: a.nav, item: `${SITE_URL}/renters-rights/${a.slug}` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <section className="wrap pt-14 pb-8 md:pt-20">
        <nav className="eyebrow text-muted flex flex-wrap gap-2 rise rise-1" aria-label="Breadcrumb">
          <Link href="/renters-rights" className="hover:text-ink">
            Renters&apos; rights
          </Link>
          <span aria-hidden>/</span>
          <span className="text-ink-soft">{a.nav}</span>
        </nav>
        <p className="eyebrow text-ink-soft mt-4 rise rise-1">{a.eyebrow}</p>
        <h1 className="font-display text-[2.4rem] sm:text-5xl lg:text-[3.4rem] leading-[1.05] mt-3 max-w-3xl rise rise-2">
          <Headline title={a.title} mark={a.markWord} />
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-2xl rise rise-3">{a.intro}</p>
        <p className="mt-5 font-mono text-xs text-muted rise rise-4">Updated {a.updated}</p>
      </section>

      {/* The short version */}
      <section className="wrap pb-10">
        <div className="torn torn--yellow">
          <div className="p-6 sm:p-8">
            <h2 className="font-display text-xl sm:text-2xl text-ink">The short version</h2>
            <ul className="mt-4 space-y-2.5">
              {a.takeaways.map((t) => (
                <li key={t} className="flex gap-3 text-ink leading-relaxed">
                  <span aria-hidden className="font-display text-ink/70 shrink-0">
                    →
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="wrap pb-10">
        <div className="max-w-2xl grid gap-9">
          {a.sections.map((s, i) => (
            <div key={i}>
              <h2 className="font-display text-2xl sm:text-[1.8rem] leading-tight flex items-baseline gap-3">
                <span className="font-mono text-sm text-ink-soft shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.heading}
              </h2>
              <div className="mt-4 space-y-4 text-ink-soft leading-relaxed">
                {s.paras?.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {s.bullets && (
                  <ul className="space-y-2 pl-1">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span aria-hidden className="text-ink shrink-0 font-semibold">
                          •
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.callout && (
                  <p className="text-ink bg-paper-deep border-l-4 border-ink pl-4 py-3 rounded-r-lg">
                    <strong>{s.callout.label}:</strong> {s.callout.text}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="wrap pb-10">
        <div className="hairline pb-4 mb-7">
          <h2 className="font-display text-2xl sm:text-3xl">Quick answers</h2>
        </div>
        <div className="max-w-2xl grid gap-5">
          {a.faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-display text-lg sm:text-xl text-ink">{f.q}</h3>
              <p className="mt-2 text-ink-soft leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer + authorities */}
      <section className="wrap pb-12">
        <div className="torn torn--ink">
          <div className="p-6 sm:p-8 text-white/90">
            <p className="eyebrow !text-yellow">One honest note</p>
            <p className="mt-3 leading-relaxed max-w-2xl">
              This is a plain-English starting point, not legal advice, and the
              rules have moving parts. For your exact situation, these free,
              trustworthy services are the ones to lean on:
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              {[
                ["Shelter", "https://www.shelter.org.uk/"],
                ["Citizens Advice", "https://www.citizensadvice.org.uk/housing/"],
                ["GOV.UK renting", "https://www.gov.uk/private-renting"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-yellow underline decoration-2 underline-offset-2 hover:text-white"
                  >
                    {label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related + CTA */}
      <section className="wrap pb-14">
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="torn h-full">
            <div className="p-7 h-full flex flex-col">
              <p className="eyebrow text-ink-soft">Keep reading</p>
              <h2 className="font-display text-2xl mt-2">More on your rights</h2>
              <div className="mt-4 flex flex-col gap-2.5 grow">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/renters-rights/${r.slug}`}
                    className="font-semibold text-ink underline decoration-yellow decoration-[3px] underline-offset-2 hover:decoration-ink"
                  >
                    {r.nav} →
                  </Link>
                ))}
                <Link
                  href="/renters-rights"
                  className="font-semibold text-ink underline decoration-yellow decoration-[3px] underline-offset-2 hover:decoration-ink"
                >
                  Deposits, repairs &amp; who pays →
                </Link>
              </div>
            </div>
          </div>
          <div className="torn torn--ink h-full">
            <div className="p-7 h-full flex flex-col">
              <h2 className="font-display text-2xl text-white">Had a landlord who broke these rules?</h2>
              <p className="mt-2 text-white/80 leading-relaxed grow">
                Knowing your rights is step one. Step two is warning the next
                tenant. Look up your old address and leave the review your
                landlord earned.
              </p>
              <Link href="/#waitlist" className="btn btn-yellow mt-5 w-fit">
                Get early access
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
