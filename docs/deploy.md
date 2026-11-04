# RentRant — Deploy Guide (free validation pilot)

Goal: `rentrant.co.uk` live, free, with the waitlist saving real signups.
Hosting = Vercel (free). Storage = Supabase (free). Domain + email stay at GoDaddy.

The code is ready and committed. The steps below run through **your** accounts —
Claude can't create them for you — but each is copy-paste.

---

## Step 1 — Supabase (free) : where signups are stored
1. Create a free account at **supabase.com** → **New project** (pick any name, a strong DB password, closest region = London/EU).
2. Open the project's **SQL Editor** and run:

```sql
create table if not exists public.waitlist (
  id          bigint generated always as identity primary key,
  email       text not null unique,
  university  text not null,
  role        text,
  created_at  timestamptz not null default now()
);
-- RLS on, no public policies: the public can't read the list.
-- The server uses the service_role key, which bypasses RLS to insert.
alter table public.waitlist enable row level security;
```

3. In **Project Settings → API**, copy two values (keep them secret):
   - **Project URL** → `https://xxxx.supabase.co`  → this is `SUPABASE_URL`
   - **service_role** secret key → this is `SUPABASE_SERVICE_ROLE_KEY`

> The `service_role` key is powerful — it goes **only** into Vercel's env vars (Step 3). Never commit it or paste it publicly.

---

## Step 2 — Get the code on Vercel
**Recommended: GitHub → Vercel** (every future change auto-deploys)
1. **github.com → New repository** → name `rent-rant`, **Private**, **no** README/.gitignore/license.
2. Paste the repo URL to Claude → Claude pushes the existing commits.
3. **vercel.com → Add New → Project → Import** the `rent-rant` repo. Framework auto-detects as **Next.js**. Don't deploy yet — do Step 3 first (or redeploy after).

_(Alternative: Vercel CLI — Claude runs `vercel` from the folder, you approve one browser login. No GitHub.)_

---

## Step 3 — Add the Supabase keys to Vercel
In the Vercel project → **Settings → Environment Variables**, add (Production):
| Name | Value |
|---|---|
| `SUPABASE_URL` | your `https://xxxx.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | your service_role secret |

Then **Deploy**. You now have a live `…vercel.app` URL — submit the waitlist on it and check the row appears in Supabase → Table Editor → `waitlist`.

---

## Step 4 — Point rentrant.co.uk at it (keep GoDaddy email safe)
1. Vercel project → **Settings → Domains → Add** `rentrant.co.uk` (and `www.rentrant.co.uk`). Vercel shows the exact DNS records.
2. In **GoDaddy → your domain → DNS**, add what Vercel shows — typically:
   - **A record**: name `@` → value `76.76.21.21`
   - **CNAME**: name `www` → value `cname.vercel-dns.com`

### ⚠️ Protect your email
- **Do NOT change the nameservers** to Vercel's. Leave GoDaddy as the DNS manager.
- **Do NOT touch the `MX` records** (those route your email).
- Only add/let-through the `A` and `CNAME` for the website.
- After it propagates (minutes–a couple of hours), test an email to yourself to confirm it still arrives.

---

## Done = validation pilot is live
`rentrant.co.uk` serves the site, the waitlist saves to Supabase, email still works.
Then run the Christmas campaign and watch the signups (especially per-campus) in Supabase.

### Your to-dos vs Claude's
- **You:** create Supabase project + run SQL; create GitHub repo (or approve CLI login); add env vars in Vercel; add the DNS records at GoDaddy.
- **Claude:** has the code production-ready; pushes to the repo; can walk each step and verify the live site + that a test signup lands in Supabase.
