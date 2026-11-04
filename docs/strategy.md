# RentRant — Strategy Brief

**Discovery · Implementation · Marketing · Cost**
_Working document — last updated 2026-10-12. Numbers are estimates; verify live pricing before budgeting._

---

## 0. The core idea (the "top property")

RentRant's flagship proposition is no longer "a global review site." It's:

> **Gated, real-world rental communities — launched one at a time, the way Facebook launched campus by campus — with a persistent review layer and live Yahoo-style chat rooms on top.**

Three things stacked:

1. **Reviews** — the durable utility. Honest, address-pinned reviews of landlords/agents. _(What you've built the shop window for.)_
2. **The Wall** — a per-community feed. Early-Facebook energy: your network is people renting in *your* world (your uni, your estate, your postcode).
3. **Rooms** — the live layer. Yahoo-style real-time chat for "anyone viewing this flat tomorrow?", "my landlord just tried to…", deposit war-rooms.

The unlock is the **gating**. Instead of one empty global network, you launch many small *dense* networks that each hit critical mass on their own — and each one is trusted because membership is verified and bounded.

---

## 1. DISCOVERY

### 1.1 Why the Facebook model fits this problem
Early Facebook's genius wasn't features — it was **sequencing**. Harvard only → Ivies → US colleges → everyone. Each network was:
- **Bounded** (a real community that already existed offline),
- **Verified** (`.edu` email = you're actually here),
- **Dense** (everyone you'd want to connect with was already in).

Density is everything for a social/chat product. A review site can limp along half-empty; a **chat room with nobody in it is dead on arrival.** Gating is how you guarantee the first rooms are full.

### 1.2 The gating axes (your "schools/colleges")
Ranked by how well they create dense, verifiable, high-pain communities:

| Community type | Verification | Density | Pain | Virality | Verdict |
|---|---|---|---|---|---|
| **University** | `.ac.uk` email | Very high | Brutal | Very high | **Beachhead** |
| Building / estate / new-build | Proof of address | High | High | Medium | Phase 2 |
| Neighbourhood / postcode | Proof of address | Medium | High | Medium | Phase 2 |
| Employer / grad-scheme cohort | Work email | Medium | Medium | Medium | Later |

### 1.3 Why university is the Harvard
Students are the perfect beachhead, for the same reasons Harvard was:
- They **all rent**, and get **comprehensively screwed** (deposits, damp, dodgy agents, guarantor scams).
- They're **geographically concentrated** and **socially dense** — word of mouth is free and instant.
- They're **chronically online** and love a shareable villain (the landlord archetypes are TikTok gold).
- **Built-in renewal:** a new cohort arrives every September with the exact same pain. The market refreshes itself annually — you never fully "finish" a campus.
- **Clean verification:** `.ac.uk` email is your `.edu`.

Dominate **one** campus completely before touching a second. A campus where RentRant is "the thing everyone uses to check a landlord" is worth more than 10 campuses where it's half-known.

### 1.4 Identity & trust model
- **Verified membership, pseudonymous presence.** You prove you belong (`.ac.uk` / proof of tenancy) but post under a handle. Tenants *need* anonymity from landlords; the community *needs* accountability. Verified-but-pseudonymous threads that needle.
- **"Verified tenant" badge** on reviews where tenancy is proven — massively raises trust and defensibility.
- Accountability is **within the community** (members can be suspended; bad actors are visible to moderators), which is softer and safer than an open global board.

### 1.5 Competitive landscape & the wedge
- **Marks Out Of Tenancy, OpenRent reviews** — review databases, but thin, no community, no live layer.
- **Facebook housing groups / SpareRoom / Reddit (r/HousingUK, r/uklandlord)** — where the conversation *actually* happens now, but unstructured, not address-pinned, ephemeral, and not tenant-first.
- **Generation Rent / tenant unions** — advocacy, not product.

**The wedge:** nobody owns the intersection of *address-pinned reviews* + *a trusted community of people renting in your exact world* + *live chat*. The Facebook groups prove the demand; they're just the wrong container. RentRant is the right container.

### 1.6 Key risks (design around these from day one)
1. **Legal / defamation** — the biggest one. Live, pseudonymous chat *naming real landlords/agents* is far riskier than moderated reviews. Needs: clear "opinion, not fact" framing, a fast notice-and-takedown flow, a reporting system, retained records, T&Cs drafted by a solicitor, and probably liability insurance before scaling.
2. **Moderation load** — scales with activity; underfunding it kills trust and raises legal exposure.
3. **Cold-start** — mitigated by gating, but still real per-campus. You must seed each new campus with content before launch.
4. **Anonymity vs abuse** — pseudonymity invites pile-ons and fake reviews; verification + rate limits + reporting are the counterweights.
5. **Two-sided tension** — landlords will want to respond / dispute / astroturf. Decide early whether they get a (clearly-labelled) right of reply.

### 1.7 Decisions you need to make
- [ ] Which **campus** is campus #1? (criteria in §3.2)
- [ ] **Solo/bootstrapped** build or **raise/hire**? (changes everything in §2 and §4)
- [ ] Do landlords get a **right of reply**?
- [ ] Verification bar for v1: email-only, or email **+** proof-of-tenancy for the badge?

---

## 2. IMPLEMENTATION

### 2.1 Phasing (each phase tied to the gating strategy)
| Phase | Goal | Scope |
|---|---|---|
| **0 — Now** | Capture demand, pick the campus | Marketing site (built) + **waitlist that asks "which uni?"**. Let demand choose your beachhead. |
| **1 — Single-campus MVP** | Prove density on one campus | `.ac.uk` sign-up, one community network, review wall, address lookup, a few seeded rooms, moderation tools |
| **2 — Expand** | Repeat the playbook | More campuses; add building/postcode networks; "verified tenant" badge |
| **3 — Scale** | Live layer + retention | Rooms at scale, notifications, DMs, native mobile app |

### 2.2 Stack (building on the current Next 16 site)
| Layer | Recommendation | Why |
|---|---|---|
| Frontend | **Next.js** (have it) | Already built, SSR, great DX |
| Auth | **Supabase Auth** — email OTP with **domain allow-list** (`*.ac.uk`) | Domain gating = the `.edu` trick, out of the box |
| DB | **Supabase Postgres** + Row-Level Security | RLS enforces "you only see your community" cleanly |
| Realtime (Rooms) | **Supabase Realtime** to start; **PartyKit / Ably** if rooms get heavy | Don't build sockets yourself |
| Storage | Supabase Storage | Review photos, message screenshots |
| Address lookup | **getAddress.io / Ideal Postcodes** (UK) or Mapbox | UK-accurate; **watch cost at scale** (per-lookup) |
| Email | **Resend** or **Postmark** | Verification + notifications |
| Moderation | **OpenAI/Perspective** auto-filter + reactive reports + human queue | Automated first pass, human for edge cases |
| Hosting | **Vercel** | Zero-config for Next |
| Mobile (Phase 3) | **Expo / React Native** | Reuse React skills |

**One all-in-one call to make:** Supabase gives you auth + DB + realtime + storage in a single service — ideal for a solo/small build. Only split realtime out to PartyKit/Ably if/when rooms get genuinely busy.

### 2.3 Data model (sketch)
`users` · `communities` (uni/building/area) · `memberships` (user↔community, verified?) · `properties` (address-keyed) · `reviews` (property, author, rating, body, landlord-type, verified-tenant?) · `rooms` (community or property scoped) · `messages` · `reports` (moderation) · `landlords/agents` (optional entity to aggregate reviews).

RLS rule of thumb: a user only reads a community's wall/rooms if they have a verified membership in it. Reviews can be public (SEO + the shop window); rooms are members-only.

### 2.4 Trust & safety (build in, not bolt on)
- Report button on every review and message → moderation queue.
- Notice-and-takedown flow with logged timestamps.
- Rate limits + new-account cool-downs (anti-pile-on, anti-spam).
- "Opinion / personal experience" framing in UI and T&Cs.
- Verified-tenant badge pipeline (proof upload → review → badge).

### 2.5 Skills needed
Full-stack TS/Next + Supabase/Postgres (you + Claude can cover a lot), basic design (done — the system exists), and **one hour of a solicitor** before public launch. Moderation = your time early, a trusted student mod per campus later.

---

## 3. MARKETING / GO-TO-MARKET

### 3.1 The motion: campus domination, not a broad launch
Pour everything into **one** campus until RentRant is the default verb for "check a landlord" there. Depth beats breadth. Then copy-paste the playbook to campus #2.

### 3.2 Picking campus #1
Score candidates on: big student renter population · brutal/expensive rental market · concentrated housing areas · strong student culture/SU · a founder connection (don't underrate "you know someone there"). Big-city unis with notorious student-housing markets are the archetype.

### 3.3 Launch tactics (per campus)
- **Seed before you open.** Pre-load the campus with 50–100 real reviews of known local landlords/agents (scrape public complaints, interview students). Never launch an empty campus.
- **Student ambassadors** — a handful of well-connected students, paid in cash/swag, running it on the ground.
- **Infiltrate where they already are** — the big student housing Facebook groups, course group chats, halls WhatsApps. RentRant is the structured upgrade to exactly that behaviour.
- **Freshers' fair + SU partnership** — a stall, Ranty stickers, "check your landlord before you sign."
- **Flyering with teeth** — lecture halls, viewing-heavy streets, letting-agent windows (cheekily).
- **The content engine** — the landlord archetypes + real rant screenshots are *built* to go viral on TikTok/IG/Reddit. "What's your landlord's type?" is a format. Ranty is the mascot that carries it.
- **FOMO unlock** — "X signups and [campus] goes live." Waitlist as a launch event.

### 3.4 Retention loops
- **The tenancy calendar is your content calendar:** Sept move-in → Jan/Feb hunting season → summer deposit-dispute season. Programme notifications and campaigns to it.
- **Rooms create daily habit** where reviews are occasional.
- Notifications: "new review on a flat you're watching", "someone replied in your deposit room".

### 3.5 Partnerships
SUs, university accommodation offices, tenant unions, Citizens Advice, Generation Rent. Credibility + distribution + a safety/legal halo.

### 3.6 Metrics that matter
Per-campus **density** (% of renting students signed up), reviews per property, **WAU in rooms** (the real engagement signal), activation rate (signup → first review/room post), and time-to-first-full-room on a new campus.

---

## 4. COST BREAKDOWN

> UK figures, GBP, **approximate as of 2026 — verify current pricing.** Infra is cheap early; the real costs are **your time**, **address-lookup at scale**, **moderation**, and **legal**.

### 4.1 Monthly infra by phase
| Service | Phase 0 (waitlist) | Phase 1 (1 campus, ~hundreds–low thousands) | Phase 2–3 (multi-campus, 10k+) |
|---|---|---|---|
| Vercel | Free | Free–£16 (Pro) | £16–£60+ |
| Supabase | Free | ~£20 (Pro) | £20–£200+ (DB/MAU/realtime) |
| Email (Resend/Postmark) | Free | Free–£16 | £16–£60 |
| Address lookup | Free (mock) | ~£0–£40 | **£50–£500+ (scales per-lookup — cache aggressively)** |
| Moderation APIs | — | Free–£20 | £20–£100 |
| Domain | ~£1/mo amortised | ~£1 | ~£1 |
| **Infra subtotal** | **~£0–5/mo** | **~£40–110/mo** | **~£150–900+/mo** |

### 4.2 One-off & periodic
| Item | Cost | When |
|---|---|---|
| Solicitor — T&Cs + defamation/notice-and-takedown policy | **£1,000–£5,000** | Before public launch |
| Liability insurance | £hundreds–£low-thousands/yr | Before scaling |
| Apple Developer | £79/yr | Phase 3 (mobile) |
| Google Play | £20 one-off | Phase 3 (mobile) |

### 4.3 Build labour (pick a scenario)
| Scenario | Build cost | Notes |
|---|---|---|
| **DIY (you + Claude)** | £0 labour | Weeks of your time; most control; recommended for MVP |
| **Freelance MVP** | **£8k–£25k** | Single-campus v1, depending on scope/polish |
| **Small team (Phase 2+)** | £salaries | Only after a campus is proven |

### 4.4 Marketing per campus launch
| Item | Cost |
|---|---|
| Ambassadors (3–5, per term) | £500–£2,000 |
| Swag / stickers / flyers (Ranty merch) | £200–£800 |
| SU stall / freshers' fair | £0–£500 |
| Content (mostly your time; optional boosts) | £0–£500 |
| **Per-campus launch** | **~£700–£3,800** |

### 4.5 Rough all-in budgets
- **Phase 0 (now → waitlist):** effectively **£0–£50/mo**. Just ship the waitlist and collect "which uni?" demand.
- **Phase 1 (first campus, DIY):** **~£1.5k–£6k one-off** (mostly legal) **+ ~£50–£150/mo** infra + **~£1–4k** launch marketing.
- **Phase 1 (first campus, freelance build):** add **£8k–£25k**.
- **Phase 2–3:** infra grows with usage; budget for **human moderation hours**, **insurance**, and **address-lookup caching** as the three cost-control priorities.

---

## 5. Plan B — the two-sided trust layer (how it makes money)
RentRant isn't only a place to be *informed*. The bigger model is a **two-sided marketplace**: good landlords/agents **pay a small fee to advertise**, tenants are **matched to the right landlord**, and **verified tenant reviews are the thing that makes a listing credible.**

### The model
- **Tenants: free.** Read reviews, join rooms, find well-reviewed places.
- **Landlords/agents: pay** to list/advertise and reach tenants — and their **reputation (real reviews) *is* their advertising.**
- **Matching:** tenants find landlords with proven track records; good landlords attract good tenants.

### Why it's differentiated
Rightmove / SpareRoom / OpenRent have listings but **no trusted tenant-reputation layer**. RentRant's wedge = **listings backed by verified tenant reviews + matching.** Nobody owns "the trust layer for renting."

### Revenue
- A small **listing / advertising fee** per landlord/agent (subscription or per-listing).
- Later: featured placement, verified-landlord badges, agent tools. **Tenants always free.**
- A validated marketplace is itself the **bootstrapping case** — revenue before any app or funding.

### The non-negotiable: firewall reviews from ad money
Landlords must **never** be able to pay to remove, bury, or buy reviews. The instant users suspect money moves reviews, the trust — your entire moat — is gone. Keep reviews independent, and say so loudly. (This also matters legally.)

### Tone resolves cleanly
Stay tenant-first. **Villains get the rants; good landlords get the customers** — "prove you're one of the good ones and tenants will come to you." Two-sided, not contradictory.

### What this changes in the plan
- **Second audience / channels:** landlords & agents become a target too — which is where **Nextdoor, local Facebook groups, and landlord/agent forums** earn a place (for recruiting *advertisers*, not tenants).
- **Validation:** capture **both sides** on the waitlist (add a "Landlord / Agent" option) to measure advertiser demand alongside tenant demand from day one.
- **Liquidity:** the campus/area-density strategy still applies — matching needs enough tenants **and** enough listed landlords in one place, so seed both per beachhead.

---

## 6. Recommended next moves
1. **Collect waitlist demand by university** (live now) — let real signups pick your beachhead.
2. **Add a "Landlord / Agent" option to the waitlist** — start measuring the Plan B advertiser side immediately.
3. **Draft the single-campus MVP spec** (auth + wall + rooms + moderation) scoped to one university.
4. **Talk to one solicitor** about the defamation/takedown model — *and* the review-vs-paid-advertising firewall — before any user content or paid listings go live.
