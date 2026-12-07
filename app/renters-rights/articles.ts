// Deep-dive renters' rights articles. Each one targets a real search cluster
// pulled from Search Console (the "rights", "eviction" and "rent increase"
// queries that already show impressions), and reflects the Renters' Rights Act
// 2025, whose main provisions commenced 1 May 2026 in England.
//
// Accuracy note: the headline changes below (Section 21 abolition, periodic
// tenancies, once-a-year rent rises, 2 months' notice) are confirmed by Shelter
// (england.shelter.org.uk, updated Sept 2026). Deposit protection figures are
// long-standing law (Housing Act 2004 / Tenant Fees Act 2019). Anything the
// official sources don't pin down (exact form names, new penalty amounts, the
// landlord database timetable) is kept deliberately general. Every article links
// Shelter, Citizens Advice and GOV.UK for the definitive word.

export type Section = {
  heading: string;
  paras?: string[];
  bullets?: string[];
  callout?: { label: string; text: string };
};

export type Faq = { q: string; a: string };

export type RightsArticle = {
  slug: string;
  nav: string; // short label for chips and related links
  eyebrow: string;
  title: string; // H1
  markWord?: string; // word in the title to highlight
  metaTitle: string;
  metaDescription: string;
  updated: string;
  intro: string;
  takeaways: string[];
  sections: Section[];
  faqs: Faq[];
  related: string[]; // slugs
};

export const ARTICLES: RightsArticle[] = [
  {
    slug: "renters-rights-uk",
    nav: "Your rights as a renter",
    eyebrow: "The 2026 rundown",
    title: "What are my rights as a renter in the UK?",
    markWord: "rights",
    metaTitle: "What are my rights as a renter? (UK, 2026 guide) · RentRant",
    metaDescription:
      "The rights every UK renter has in 2026, after the Renters' Rights Act. No-fault evictions gone, rent rises capped to once a year, repairs, deposits and privacy. Plain English.",
    updated: "December 2026",
    intro:
      "Renting in England changed more in 2026 than it had in thirty years. The Renters' Rights Act came into force on 1 May 2026 and tore up a lot of what landlords used to get away with. Here is what you are actually entitled to now, in plain English, with none of the legal fog.",
    takeaways: [
      "No-fault (Section 21) evictions are gone. A landlord now needs a real, legal reason to evict you.",
      "Fixed terms are gone too. Your tenancy rolls on month to month, and you can leave with 2 months' notice.",
      "Rent can only go up once a year, with at least 2 months' notice, and you can challenge it.",
      "Your home has to be fit to live in. Repairs, heating, damp and mould are the landlord's job.",
      "Your deposit must be protected, and you cannot be turned away for claiming benefits or having kids.",
    ],
    sections: [
      {
        heading: "You can't be kicked out for no reason",
        paras: [
          "This is the big one. For years, landlords could use a Section 21 notice to end your tenancy without giving any reason at all. From 1 May 2026, that is gone. Most no-fault evictions have ended.",
          "A landlord can still evict you, but now they need a specific legal ground: things like serious rent arrears, selling the property, or moving a family member in. No reason, no eviction.",
        ],
      },
      {
        heading: "Your tenancy rolls on, on your terms",
        paras: [
          "Fixed-term assured shorthold tenancies are over. If you signed a fixed term before May 2026, it automatically became a rolling (periodic) tenancy. You did not need to do anything.",
          "The upside for you: you are not locked in. If you want to leave, you usually give 2 months' notice in writing, whenever you like. No waiting for a contract to run out.",
        ],
      },
      {
        heading: "Rent can only rise once a year",
        paras: [
          "Your landlord can increase the rent only once in any 12 months, and they have to give you at least 2 months' notice using a formal notice. Clauses buried in your old contract that let rent creep up more often cannot be used anymore.",
          "There is no fixed cap on the amount, but it should be roughly in line with similar homes nearby. If it looks like a stitch-up, you can challenge it at a tribunal, and they cannot evict you for doing so.",
        ],
      },
      {
        heading: "Your home has to be fit to live in",
        paras: [
          "The structure, heating, hot water, gas, electrics and plumbing are the landlord's responsibility by law. It does not matter what the tenancy agreement says. They cannot sign that duty away.",
          "Damp and mould caused by leaks, failed damp-proofing or a place that can't be ventilated are the landlord's problem to fix, not a 'lifestyle' issue to pin on you.",
        ],
        callout: {
          label: "What to do",
          text: "Report every fault in writing and keep the thread. If the landlord ignores it, your council's environmental health team can inspect and order them to act.",
        },
      },
      {
        heading: "Your money is protected",
        paras: [
          "Your deposit must be placed in a government-backed protection scheme, and the landlord must tell you which one. Deposits are usually capped at five weeks' rent. If a landlord fails to protect it, a court can order them to pay you up to three times the deposit back.",
          "On top of that, a landlord can now only ask for up to one month's rent in advance, and councils can fine the ones who demand more.",
        ],
      },
      {
        heading: "You can't be shut out unfairly",
        paras: [
          "Landlords and agents can no longer refuse to rent to you just because you claim benefits or have children. Councils can fine them for it.",
          "And it is still your home while you live there. A landlord must give at least 24 hours' written notice before visiting, except in a genuine emergency like a burst pipe or gas leak.",
        ],
      },
      {
        heading: "More is still rolling out",
        paras: [
          "The Act is being switched on in stages. Further measures, like a national landlord database and wider standards for rented homes, are following on. The rights above are the ones already in force and the ones most likely to affect you day to day.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are my basic rights as a renter in the UK?",
        a: "As of 2026 you have the right not to be evicted without a legal reason, a tenancy that rolls on rather than a fixed term, rent rises no more than once a year, a home that is safe and fit to live in, a protected deposit, and at least 24 hours' notice before your landlord visits. You also cannot be refused a tenancy for claiming benefits or having children.",
      },
      {
        q: "Did renters get more rights in 2026?",
        a: "Yes. The Renters' Rights Act came into force on 1 May 2026 in England. It abolished no-fault (Section 21) evictions, ended fixed-term assured shorthold tenancies, limited rent increases to once a year, capped rent in advance at one month, and banned discrimination against benefit claimants and families.",
      },
      {
        q: "Do these rights apply across the whole UK?",
        a: "The Renters' Rights Act applies to England. Scotland, Wales and Northern Ireland have their own separate renting laws, some of which already gave tenants similar protections. Always check the rules for the nation you rent in.",
      },
    ],
    related: ["can-my-landlord-evict-me", "can-my-landlord-increase-rent"],
  },
  {
    slug: "can-my-landlord-evict-me",
    nav: "Can my landlord evict me?",
    eyebrow: "Eviction, after Section 21",
    title: "Can my landlord still evict me? Section 21 is gone",
    markWord: "Section 21",
    metaTitle: "Can my landlord evict me? Section 21 is gone (UK, 2026) · RentRant",
    metaDescription:
      "No-fault Section 21 evictions were abolished on 1 May 2026. Here's how a UK landlord can still legally evict you now, the notice you should get, and what to do if you're served.",
    updated: "December 2026",
    intro:
      "If you have heard that landlords can't just throw you out anymore, it is true. No-fault evictions ended in England on 1 May 2026. But landlords can still evict you in certain situations, so here is exactly where you stand and what to do if a notice lands on your doormat.",
    takeaways: [
      "Section 21 no-fault evictions are abolished. A landlord can no longer end your tenancy without a reason.",
      "They now need a specific legal ground, such as rent arrears or genuinely selling the property.",
      "You should get proper written notice, and the length depends on the reason.",
      "A notice is not the same as an eviction. Only a court can actually order you to leave.",
      "Get advice fast if you are served. Shelter and Citizens Advice are free.",
    ],
    sections: [
      {
        heading: "The headline: no more no-fault evictions",
        paras: [
          "Until 2026, a landlord could hand you a Section 21 notice and end your tenancy without giving a single reason, as long as they followed the paperwork. From 1 May 2026, your private landlord cannot give you a Section 21 notice at all. Most no-fault evictions are over.",
          "That does not mean eviction is impossible. It means a landlord now has to have, and prove, a real reason.",
        ],
      },
      {
        heading: "So how can a landlord evict you now?",
        paras: [
          "To evict you, a landlord has to rely on a specific legal ground and serve the right notice. The common ones include:",
        ],
        bullets: [
          "Serious rent arrears: you owe a set amount of rent.",
          "Selling the property: the landlord genuinely intends to sell.",
          "Moving in: the landlord or a close family member wants to live there.",
          "Breaking the tenancy: things like serious damage or anti-social behaviour.",
        ],
      },
      {
        heading: "How much notice should you get?",
        paras: [
          "The notice period depends on the reason. As a rough guide, rent arrears tend to come with a shorter notice, while a landlord selling up or moving family in has to give you several months. For example, selling or moving in typically needs around 4 months' notice, and rent arrears around 4 weeks.",
          "The exact period depends on the ground used, so check your notice against official guidance rather than taking the landlord's word for it.",
        ],
      },
      {
        heading: "A notice is not an eviction",
        paras: [
          "This matters: being handed a notice does not mean you have to be out by that date, and it does not give the landlord the right to change the locks or force you out. If you do not leave, the landlord has to apply to a court, and only a court can order an eviction, carried out by county court bailiffs.",
          "A landlord who tries to remove you themselves, cuts off your utilities, or harasses you into going is breaking the law.",
        ],
        callout: {
          label: "What to do",
          text: "Do not just move out because a notice says so. Check whether the notice is even valid, and get free advice from Shelter or Citizens Advice before you do anything. The rules are detailed and landlords get them wrong.",
        },
      },
      {
        heading: "You can't be evicted for standing up for yourself",
        paras: [
          "With Section 21 gone, so is the old 'revenge eviction'. A landlord can no longer quietly end your tenancy because you asked for a repair or challenged a rent increase. If you push back on something you are entitled to, that is not a ground to evict you.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can my landlord still evict me in 2026?",
        a: "Yes, but only with a legal reason. Since 1 May 2026, no-fault Section 21 evictions are abolished in England. A landlord must now use a specific ground, such as serious rent arrears, genuinely selling the property, or a close family member moving in, and serve the correct notice.",
      },
      {
        q: "Has Section 21 been abolished?",
        a: "Yes. Section 21 'no-fault' eviction notices were abolished in England on 1 May 2026 under the Renters' Rights Act. Private landlords can no longer serve them.",
      },
      {
        q: "How much notice does a landlord have to give to evict you?",
        a: "It depends on the reason. Grounds like the landlord selling up or moving family in generally require around four months' notice, while serious rent arrears can require around four weeks. Always check the specific notice period for the ground being used.",
      },
      {
        q: "Can a landlord evict me without going to court?",
        a: "No. A notice alone cannot force you out. If you do not leave, the landlord must apply to a court, and only a court can order an eviction, which is then carried out by bailiffs. A landlord removing you themselves or changing the locks is acting illegally.",
      },
    ],
    related: ["renters-rights-uk", "can-my-landlord-increase-rent"],
  },
  {
    slug: "can-my-landlord-increase-rent",
    nav: "Can my landlord raise the rent?",
    eyebrow: "Rent increases, the new rules",
    title: "Can my landlord put the rent up?",
    markWord: "rent",
    metaTitle: "Can my landlord increase my rent? UK rules for 2026 · RentRant",
    metaDescription:
      "Since 2026, UK landlords can raise the rent only once a year, with 2 months' notice. Here's how much they can charge, how to challenge an increase, and what a tribunal can do.",
    updated: "December 2026",
    intro:
      "Got a message saying the rent is going up? Before you panic or pay, know this: the rules changed in 2026, and landlords have far less room to squeeze you than they used to. Here is what a landlord can and can't do when it comes to raising your rent.",
    takeaways: [
      "Rent can be raised only once every 12 months.",
      "You must get at least 2 months' notice, on a formal notice.",
      "Old contract clauses that let rent rise automatically no longer count.",
      "There is no fixed cap, but the rent should match similar local homes.",
      "You can challenge an increase at a tribunal, and you cannot be evicted for it.",
    ],
    sections: [
      {
        heading: "Once a year, and that's it",
        paras: [
          "The headline rule: your landlord can only increase the rent once in any 12-month period. Gone are the days of surprise mid-tenancy hikes. If they put it up in March, they cannot come back for more in September.",
        ],
      },
      {
        heading: "They have to give you proper notice",
        paras: [
          "A landlord must give you at least 2 months' notice of a rent increase, in writing, using a formal notice (a section 13 notice). A text saying 'rent's going up next month' does not cut it.",
          "And here is a big one: clauses in your old tenancy agreement that let the rent rise automatically, or 'rent review' clauses, cannot be used anymore. The formal process is the only route.",
        ],
      },
      {
        heading: "How much can they actually charge?",
        paras: [
          "There is no hard legal cap on the new amount. But it is not a free-for-all either: the increase should be roughly in line with what similar homes in your area rent for. A landlord cannot lawfully use a sky-high rent increase as a backdoor way to force you out.",
        ],
      },
      {
        heading: "If it's too much, challenge it",
        paras: [
          "If you think the increase is unfair or above the going local rate, you can take it to a First-tier Tribunal. The tribunal looks at what the property is really worth and can set a lower rent.",
          "Two things worth knowing. The tribunal cannot raise your rent higher than the landlord asked for, so challenging does not backfire on the amount. And your landlord cannot evict you for challenging an increase. That protection is exactly why no-fault evictions were scrapped.",
        ],
        callout: {
          label: "What to do",
          text: "Do not just accept the number. Check what similar local places cost on the usual listing sites, keep the notice, and get free advice from Shelter or Citizens Advice before the increase date if it looks steep.",
        },
      },
      {
        heading: "What about rent before you even move in?",
        paras: [
          "The squeeze is not just on existing tenants. A landlord can now only ask for up to one month's rent in advance, and you should only be asked to pay the rent that was advertised. Demands for huge upfront sums or quiet 'bidding wars' above the asking rent are being stamped out, and councils can fine landlords who break the rules.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often can my landlord increase the rent?",
        a: "Since 2026, a landlord in England can increase the rent only once in any 12-month period, and must give you at least two months' notice using a formal section 13 notice.",
      },
      {
        q: "Can my landlord increase my rent by any amount they want?",
        a: "There is no fixed legal cap, but the increase should be in line with rents for similar homes in your area. If it is too high, you can challenge it at a First-tier Tribunal, which can set a lower rent.",
      },
      {
        q: "Can I be evicted for challenging a rent increase?",
        a: "No. Your landlord cannot evict you for challenging a rent increase at a tribunal. No-fault Section 21 evictions were abolished in 2026, which removed the old 'revenge eviction' route.",
      },
      {
        q: "Can my landlord use a rent review clause to put the rent up?",
        a: "No. Clauses in a tenancy agreement that let rent rise automatically, including rent review clauses, can no longer be used. A landlord has to follow the formal once-a-year notice process instead.",
      },
    ],
    related: ["renters-rights-uk", "can-my-landlord-evict-me"],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
