"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ROOMS, GROUP_ORDER, type Msg } from "../rooms-data";
import { ARCHETYPES } from "../data";

const AVATAR_COLORS = [
  { bg: "#FFC72C", fg: "#16150f" },
  { bg: "#CFE045", fg: "#16150f" },
  { bg: "#E23B2E", fg: "#ffffff" },
  { bg: "#3f7d5a", fg: "#ffffff" },
  { bg: "#4a79c4", fg: "#ffffff" },
  { bg: "#6E3D1B", fg: "#ffffff" },
  { bg: "#16150f", fg: "#ffffff" },
];

function colorFor(handle: string) {
  let h = 0;
  for (let i = 0; i < handle.length; i++) h = (h * 31 + handle.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

function initials(handle: string) {
  const clean = handle.replace(/[^a-zA-Z0-9]/g, "");
  return (clean.slice(0, 2) || "??").toUpperCase();
}

function Avatar({ handle, me }: { handle: string; me?: boolean }) {
  const c = me ? { bg: "#16150f", fg: "#FFC72C" } : colorFor(handle);
  return (
    <span
      aria-hidden
      className="grid place-items-center h-9 w-9 rounded-lg border-2 border-ink shrink-0 font-mono text-xs font-bold"
      style={{ background: c.bg, color: c.fg }}
    >
      {me ? "ME" : initials(handle)}
    </span>
  );
}

function Dot({ online }: { online: boolean }) {
  return (
    <span
      aria-hidden
      className="inline-block h-2.5 w-2.5 rounded-full border border-ink/40"
      style={{ background: online ? "#3f7d5a" : "#c9c6ba" }}
    />
  );
}

const EMOTES = [":)", ":D", ":P", ";)", "<3", ":("];

type Extra = Msg & { me?: boolean };

export default function RoomsClient() {
  const [activeId, setActiveId] = useState(ROOMS[0].id);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [extra, setExtra] = useState<Record<string, Extra[]>>({});
  const [buzzing, setBuzzing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const room = useMemo(() => ROOMS.find((r) => r.id === activeId)!, [activeId]);
  const messages: Extra[] = useMemo(
    () => [...room.messages, ...(extra[activeId] ?? [])],
    [room, extra, activeId]
  );

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, activeId]);

  const draft = drafts[activeId] ?? "";
  const setDraft = (v: string) => setDrafts((d) => ({ ...d, [activeId]: v }));

  function send() {
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;
    setExtra((e) => ({
      ...e,
      [activeId]: [...(e[activeId] ?? []), { user: "you", time, text, me: true }],
    }));
    setDraft("");
  }

  function buzz() {
    setBuzzing(false);
    requestAnimationFrame(() => setBuzzing(true));
    setExtra((e) => ({
      ...e,
      [activeId]: [
        ...(e[activeId] ?? []),
        { user: "__system__", time: "", text: "you sent a BUZZ to the room" },
      ],
    }));
    window.setTimeout(() => setBuzzing(false), 450);
  }

  return (
    <div className="grid lg:grid-cols-[300px_1fr] gap-5 items-start">
      {/* ---------------- DIRECTORY ---------------- */}
      <aside className="border-[2.5px] border-ink rounded-2xl bg-card overflow-hidden shadow-[5px_5px_0_0_var(--ink)]">
        <div className="bg-ink text-white px-4 py-3 flex items-center gap-2.5">
          <Image src="/ranty.png" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
          <span className="font-display text-lg leading-none">Rooms</span>
          <span className="ml-auto eyebrow text-yellow">Online</span>
        </div>

        <div className="max-h-[300px] lg:max-h-[560px] overflow-y-auto p-2">
          {GROUP_ORDER.map((group) => {
            const rooms = ROOMS.filter((r) => r.group === group);
            if (!rooms.length) return null;
            return (
              <div key={group} className="mb-2">
                <p className="eyebrow text-muted px-2 pt-2 pb-1">{group}</p>
                <ul>
                  {rooms.map((r) => {
                    const active = r.id === activeId;
                    return (
                      <li key={r.id}>
                        <button
                          type="button"
                          onClick={() => setActiveId(r.id)}
                          aria-current={active ? "true" : undefined}
                          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                            active ? "bg-ink text-white" : "hover:bg-paper-deep text-ink"
                          }`}
                        >
                          <Dot online={r.online > 0} />
                          <span className="flex-1 text-[0.92rem] font-semibold leading-tight">
                            {r.name}
                          </span>
                          <span
                            className={`font-mono text-[0.7rem] ${
                              active ? "text-yellow" : "text-muted"
                            }`}
                          >
                            {r.online}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        {/* You bar */}
        <div className="border-t-2 border-ink px-3 py-3 flex items-center gap-2.5 bg-paper">
          <Avatar handle="you" me />
          <div className="leading-tight min-w-0">
            <p className="font-mono text-sm font-bold">you</p>
            <p className="text-xs text-muted truncate">fighting my deposit</p>
          </div>
          <span className="ml-auto flex items-center gap-1.5 eyebrow text-ink-soft">
            <Dot online /> on
          </span>
        </div>
      </aside>

      {/* ---------------- CHAT WINDOW ---------------- */}
      <section
        className={`border-[2.5px] border-ink rounded-2xl bg-card overflow-hidden shadow-[6px_6px_0_0_var(--ink)] flex flex-col ${
          buzzing ? "buzzing" : ""
        }`}
      >
        {/* Room header */}
        <header className="border-b-2 border-ink px-4 sm:px-5 py-3 flex items-center gap-3 flex-wrap">
          <div className="min-w-0">
            <h2 className="font-display text-xl sm:text-2xl leading-none truncate">{room.name}</h2>
            <p className="text-sm text-muted mt-1 truncate">“{room.status}”</p>
          </div>
          <span className="ml-auto plate !py-1 text-xs font-mono flex items-center gap-1.5">
            <Dot online={room.online > 0} /> {room.online} online · {room.members} members
          </span>
        </header>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 h-[52vh] lg:h-[470px] overflow-y-auto px-4 sm:px-5 py-4 bg-paper/40 space-y-4"
        >
          {messages.map((m, i) =>
            m.user === "__system__" ? (
              <p key={i} className="text-center eyebrow text-muted">
                — {m.text} —
              </p>
            ) : (
              <MessageRow key={i} m={m} />
            )
          )}
        </div>

        {/* Emotes */}
        <div className="border-t-2 border-ink px-3 py-2 flex items-center gap-2 flex-wrap bg-paper">
          <button
            type="button"
            onClick={buzz}
            className="plate !py-1.5 text-xs font-mono hover:!bg-yellow transition-colors"
            title="Nudge everyone in the room"
          >
            ⚡ Buzz
          </button>
          <div className="flex items-center gap-1">
            {EMOTES.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setDraft((draft ? draft + " " : "") + e)}
                className="font-mono text-sm px-2 py-1 rounded-md border-2 border-transparent hover:border-ink hover:bg-card transition-colors"
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        {/* Composer */}
        <div className="border-t-2 border-ink p-2.5 flex gap-2 bg-card">
          <label htmlFor="composer" className="sr-only">
            Message {room.name}
          </label>
          <input
            id="composer"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") send();
            }}
            placeholder={`Message ${room.name}…`}
            autoComplete="off"
            className="flex-1 bg-paper border-2 border-ink rounded-lg px-3.5 py-2.5 outline-none font-medium placeholder:text-muted placeholder:font-normal focus-visible:bg-card"
          />
          <button type="button" onClick={send} className="btn btn-primary !py-2.5 !px-5">
            Send
          </button>
        </div>
      </section>
    </div>
  );
}

function MessageRow({ m }: { m: Extra }) {
  const arch = m.tag ? ARCHETYPES.find((a) => a.slug === m.tag) : undefined;

  if (m.me) {
    return (
      <div className="flex items-start gap-2.5 flex-row-reverse">
        <Avatar handle="you" me />
        <div className="max-w-[80%]">
          <div className="flex items-baseline gap-2 justify-end">
            <span className="font-mono text-xs text-muted">{m.time}</span>
            <span className="font-mono text-sm font-bold">you</span>
          </div>
          <div className="mt-1 bg-yellow border-2 border-ink rounded-xl rounded-tr-sm px-3.5 py-2 text-ink">
            {m.text}
          </div>
        </div>
      </div>
    );
  }

  const c = colorFor(m.user);
  return (
    <div className="flex items-start gap-2.5">
      <Avatar handle={m.user} />
      <div className="max-w-[85%]">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="font-mono text-sm font-bold" style={{ color: c.bg === "#FFC72C" || c.bg === "#CFE045" ? "#16150f" : c.bg }}>
            {m.user}
          </span>
          <span className="font-mono text-xs text-muted">{m.time}</span>
          {arch && (
            <span className="inline-flex items-center gap-1 marker !rotate-0 !px-1.5 text-[0.7rem] font-mono font-bold">
              {arch.name}
            </span>
          )}
        </div>
        <div className="mt-1 bg-card border-2 border-ink/15 rounded-xl rounded-tl-sm px-3.5 py-2 text-ink-soft">
          {m.text}
        </div>
      </div>
    </div>
  );
}
