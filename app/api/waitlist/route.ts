import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

type Payload = {
  email?: unknown;
  university?: unknown;
  role?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(v: unknown, max = 160): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const email = clean(body.email);
  const university = clean(body.university);
  const role = clean(body.role, 40);

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 422 }
    );
  }
  if (!university) {
    return NextResponse.json(
      { ok: false, error: "Please tell us where you rent." },
      { status: 422 }
    );
  }

  const record = {
    email,
    university,
    role: role || null,
    created_at: new Date().toISOString(),
  };

  try {
    await persist(record);
  } catch (err) {
    console.error("[waitlist] persist failed:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Try again in a moment." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}

type Record = {
  email: string;
  university: string;
  role: string | null;
  created_at: string;
};

// Persistence is pluggable via env vars, so the same code works from the first
// local test through production:
//   1. Supabase  - set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (table: waitlist)
//   2. Webhook   - set WAITLIST_WEBHOOK_URL (POSTs the JSON record)
//   3. Dev file  - no env set: appends to .data/waitlist.jsonl (local only)
async function persist(record: Record): Promise<void> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    const res = await fetch(`${supabaseUrl}/rest/v1/waitlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify(record),
    });
    if (!res.ok && res.status !== 409) {
      throw new Error(`Supabase insert failed: ${res.status} ${await res.text()}`);
    }
    return;
  }

  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    });
    if (!res.ok) throw new Error(`Webhook failed: ${res.status}`);
    return;
  }

  // Production must have a real store - hosts like Vercel have a read-only
  // filesystem, so refuse rather than silently lose signups.
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "No waitlist store configured. Set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (or WAITLIST_WEBHOOK_URL)."
    );
  }

  // Dev fallback - append one JSON object per line (local only).
  const dir = path.join(process.cwd(), ".data");
  await fs.mkdir(dir, { recursive: true });
  await fs.appendFile(path.join(dir, "waitlist.jsonl"), JSON.stringify(record) + "\n", "utf8");
  console.log("[waitlist] saved (dev file):", record.email, "·", record.university);
}
