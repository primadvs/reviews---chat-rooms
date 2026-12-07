import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "./articles";

export const metadata: Metadata = {
  title: "Renters' rights & who pays: a plain-English UK guide · RentRant",
  description:
    "Deposits, repairs, mould and damage: who actually pays, and what to do when your landlord won't. A plain-English guide for UK renters. No legal jargon.",
  alternates: { canonical: "/renters-rights" },
  openGraph: {
    title: "Renters' rights & who pays: a plain-English UK guide",
    description:
      "Deposits, repairs, mould and damage: who pays, and what to do when your landlord won't. Plain English for UK renters.",
    url: "/renters-rights",
    images: ["/og.png"],
  },
};

type QA = {
  id: string;
  q: string;
  answerHtml: string; // short, plain; also fed to FAQ schema (stripped)
  body: React.ReactNode; // richer on-page version
};

const QAS: QA[] = [
  {
    id: "deposit",
    q: "Can my landlord keep my deposit?",
    answerHtml:
      "Only for genuine costs like unpaid rent or damage beyond fair wear and tear, not for normal use. In England and Wales your deposit must be in a government-backed protection scheme within 30 days, and they must tell you which one. If you disagree with a deduction, you can raise a free dispute with that scheme.",
    body: (
      <>
        <p>
          A deposit is your money. A landlord can only keep part of it for{" "}
          <strong>real, evidenced costs</strong>: unpaid rent, bills you owed, or
          damage that goes beyond <em>fair wear and tear</em> (the normal scuffs
          of living somewhere). A worn carpet after three years isn&apos;t
          damage. A wine-stained one might be.
        </p>
        <p>
          In England and Wales, your deposit must be placed in a{" "}
          <strong>government-backed protection scheme</strong> within 30 days,
          and your landlord must tell you which one. If you dispute a deduction,
          that scheme runs a <strong>free adjudication</strong>. You don&apos;t
          pay to challenge it.
        </p>
        <p className="todo">
          <strong>What to do:</strong> photograph every room on move-in and
          move-out, timestamped. Ask which scheme holds your deposit. If a
          deduction looks unfair, raise a dispute with the scheme rather than
          accepting it.
        </p>
      </>
    ),
  },
  {
    id: "repairs",
    q: "Who pays for repairs, me or my landlord?",
    answerHtml:
      "Your landlord is responsible for the structure, heating, hot water, gas, electrics and plumbing. By law, not goodwill. You usually only pay for things you break through misuse. Always report problems in writing so there's a record.",
    body: (
      <>
        <p>
          For most rentals, the law puts the big stuff on the landlord: the{" "}
          <strong>
            structure and exterior, heating and hot water, gas, electrics,
            plumbing and sanitary fittings
          </strong>
          . That&apos;s a statutory duty. It doesn&apos;t matter what the tenancy
          agreement says, and they can&apos;t sign it away.
        </p>
        <p>
          You&apos;re generally responsible for your own mess and for things you
          damage through misuse, plus minor upkeep like changing lightbulbs. But
          a boiler that dies of old age is never your bill.
        </p>
        <p className="todo">
          <strong>What to do:</strong> report every fault <strong>in writing</strong>{" "}
          (email or text), keep the thread, and give a reasonable deadline. The
          paper trail is what protects you later.
        </p>
      </>
    ),
  },
  {
    id: "mould",
    q: "There's mould in my flat. Whose problem is it?",
    answerHtml:
      "Usually the landlord's. Mould from damp, leaks or poor ventilation is a disrepair and a health issue the landlord must deal with. Report it in writing with photos. If they ignore it, your council's environmental health team can step in.",
    body: (
      <>
        <p>
          Damp and mould are one of the most common renting nightmares, and in
          most cases they&apos;re the <strong>landlord&apos;s responsibility</strong>.
          If it&apos;s caused by leaks, failing damp-proofing, or a property that
          can&apos;t be ventilated, that&apos;s disrepair, and a home has to be fit
          to live in.
        </p>
        <p>
          Landlords sometimes blame &quot;tenant lifestyle&quot; (drying washing
          indoors, not opening windows). Condensation can play a part, but it
          doesn&apos;t cancel their duty to fix an underlying problem.
        </p>
        <p className="todo">
          <strong>What to do:</strong> report in writing with dated photos. If
          nothing happens, contact your local council&apos;s{" "}
          <strong>environmental health</strong> team. They can inspect and order
          the landlord to act.
        </p>
      </>
    ),
  },
  {
    id: "damage",
    q: "I caused the damage. Do I have to pay for everything?",
    answerHtml:
      "You pay to put right what you damaged, but not for the landlord's own legal safety checks. Example: if a tenant causes a kitchen fire, the tenant covers the repair, but the landlord's electrical safety inspection is the landlord's legal duty. Always get the split agreed in writing.",
    body: (
      <>
        <p>
          Here&apos;s a real one renters and landlords argue about. Say a tenant
          starts a kitchen fire with a chip pan. The <strong>repair</strong> to
          the damage they caused? That&apos;s reasonably the tenant&apos;s. But the{" "}
          <strong>electrical safety check</strong> afterwards is the{" "}
          <strong>landlord&apos;s own legal duty</strong>, so that cost sits with
          the landlord, not the tenant.
        </p>
        <p>
          The principle: you pay to put right the specific harm you caused. You
          don&apos;t pay for the landlord&apos;s statutory obligations, &quot;checks&quot;
          they&apos;d have to do anyway, or upgrades that leave the place better
          than before.
        </p>
        <p className="todo">
          <strong>What to do:</strong> get the split agreed{" "}
          <strong>in writing</strong> before anyone pays or deducts. Ask for
          itemised invoices. Vague &quot;call-out&quot; charges on a rent statement
          are worth questioning.
        </p>
      </>
    ),
  },
  {
    id: "entry",
    q: "Can my landlord just turn up whenever they want?",
    answerHtml:
      "No. They must give you at least 24 hours' written notice and visit at a reasonable time, except in a genuine emergency. It's your home for the length of the tenancy, so 'popping by' isn't allowed.",
    body: (
      <>
        <p>
          A tenancy gives you the right to live there undisturbed. Your landlord
          (or their agent) must give at least <strong>24 hours&apos; written
          notice</strong> and come at a reasonable time. The only exception is a{" "}
          <strong>genuine emergency</strong>, like a burst pipe or a gas leak.
        </p>
        <p>
          &quot;I was in the area&quot; is not a reason to let themselves in.
          Repeated unannounced visits can amount to harassment.
        </p>
        <p className="todo">
          <strong>What to do:</strong> ask for notice in writing and keep it
          polite but firm. Log any visits that break the rules: dates and times.
        </p>
      </>
    ),
  },
  {
    id: "unprotected",
    q: "My deposit isn't protected. What can I do?",
    answerHtml:
      "If a landlord fails to protect your deposit in a scheme and tell you the details, a court can order them to pay you up to three times the deposit, on top of returning it. Check the three schemes' free online 'is my deposit protected?' tools first.",
    body: (
      <>
        <p>
          Protection isn&apos;t optional. If your landlord didn&apos;t put the
          deposit in a scheme and give you the details within the time limit, a
          court can order them to pay you <strong>up to three times the deposit</strong>{" "}
          as a penalty, as well as returning the deposit itself.
        </p>
        <p className="todo">
          <strong>What to do:</strong> use the free &quot;is my deposit
          protected?&quot; checkers run by the three schemes. If it isn&apos;t
          protected, get advice from Shelter or Citizens Advice before you move
          out.
        </p>
      </>
    ),
  },
];

export default function RentersRights() {
  // FAQ structured data → eligible for Google's rich Q&A results
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: QAS.map((qa) => ({
      "@type": "Question",
      name: qa.q,
      acceptedAnswer: { "@type": "Answer", text: qa.answerHtml },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD is data for crawlers, not executable page script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header */}
      <section className="wrap pt-14 pb-10 md:pt-20">
        <p className="eyebrow text-ink-soft rise rise-1">The renters&apos; cheat sheet</p>
        <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-6xl mt-4 max-w-3xl rise rise-2">
          Renters&apos; rights &amp;{" "}
          <span className="marker">who pays,</span> in plain English.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-2xl rise rise-3">
          Deposits, repairs, mould, damage. The stuff landlords count on you not
          knowing. No jargon, no 40-page lease. Just the questions UK renters
          actually Google, answered straight.
        </p>
      </section>

      {/* 2026 law change: the deep-dive articles */}
      <section className="wrap pb-10">
        <div className="hairline pb-4 mb-7 flex items-baseline gap-3 flex-wrap">
          <span className="plate !bg-lime text-sm">New for 2026</span>
          <h2 className="font-display text-2xl sm:text-3xl">
            The Renters&apos; Rights Act changed everything
          </h2>
        </div>
        <p className="text-ink-soft max-w-2xl mb-6 leading-relaxed">
          Renting law in England had its biggest shake-up in thirty years in May
          2026. No-fault evictions are gone, rent rises are capped, and the power
          tilted your way. Here is what it actually means for you.
        </p>
        <div className="grid sm:grid-cols-3 gap-5">
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/renters-rights/${a.slug}`} className="torn h-full group">
              <div className="p-6 h-full flex flex-col">
                <p className="eyebrow text-muted">{a.eyebrow}</p>
                <h3 className="font-display text-xl mt-2 leading-tight group-hover:underline decoration-yellow decoration-[3px] underline-offset-2">
                  {a.nav}
                </h3>
                <p className="mt-2 text-ink-soft leading-relaxed grow text-[0.95rem]">
                  {a.takeaways[0]}
                </p>
                <span className="mt-4 font-semibold text-ink">Read it →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Jump nav */}
      <section className="wrap pb-6">
        <p className="eyebrow text-ink-soft mb-3">Or jump to the everyday stuff</p>
        <nav className="flex flex-wrap gap-2.5" aria-label="Questions on this page">
          {QAS.map((qa) => (
            <a key={qa.id} href={`#${qa.id}`} className="plate !bg-paper-deep text-sm hover:!bg-yellow">
              {qa.q}
            </a>
          ))}
        </nav>
      </section>

      {/* Q&A */}
      <section className="wrap pb-8">
        <div className="grid gap-6 lg:gap-7">
          {QAS.map((qa, i) => (
            <article key={qa.id} id={qa.id} className="torn scroll-mt-24">
              <div className="p-6 sm:p-8">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm text-ink-soft shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl sm:text-[1.9rem] leading-tight">
                    {qa.q}
                  </h2>
                </div>
                <div className="mt-4 space-y-4 text-ink-soft leading-relaxed max-w-2xl [&_.todo]:text-ink [&_.todo]:bg-paper-deep [&_.todo]:border-l-4 [&_.todo]:border-ink [&_.todo]:pl-4 [&_.todo]:py-3 [&_.todo]:rounded-r-lg">
                  {qa.body}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Disclaimer + authorities */}
      <section className="wrap pb-12">
        <div className="torn torn--ink">
          <div className="p-6 sm:p-8 text-white/90">
            <p className="eyebrow !text-yellow">One honest note</p>
            <p className="mt-3 leading-relaxed max-w-2xl">
              This is a plain-English starting point, not legal advice, and
              renting law changes. For your exact situation, these free,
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

      {/* CTA */}
      <section className="wrap pb-6">
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="torn h-full">
            <div className="p-7 h-full flex flex-col">
              <h2 className="font-display text-2xl">Had a landlord like this?</h2>
              <p className="mt-2 text-ink-soft leading-relaxed grow">
                Warn the next tenant. Look up your old address and leave the
                review your landlord earned.
              </p>
              <Link href="/#waitlist" className="btn btn-yellow mt-5 w-fit">
                Get early access
              </Link>
            </div>
          </div>
          <div className="torn h-full">
            <div className="p-7 h-full flex flex-col">
              <h2 className="font-display text-2xl">Still arguing it out?</h2>
              <p className="mt-2 text-ink-soft leading-relaxed grow">
                Tenants and landlords are hashing out exactly these questions in{" "}
                <span className="font-semibold text-ink">the Rooms</span>, including
                a &quot;Who Pays?&quot; thread.
              </p>
              <Link href="/rooms" className="btn btn-ghost mt-5 w-fit">
                Step into the Rooms →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
