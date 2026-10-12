import type { Metadata } from "next";
import RoomsClient from "../components/RoomsClient";

export const metadata: Metadata = {
  title: "Rooms — RentRant",
  description:
    "Drop into a room for your city, your building, or your current rental nightmare. Renters talking to renters, in real time.",
};

export default function RoomsPage() {
  return (
    <>
      <section className="wrap pt-14 pb-8 md:pt-20">
        <div className="flex items-center gap-3 flex-wrap rise rise-1">
          <p className="eyebrow text-ink-soft">RentRant Rooms</p>
          <span className="plate !bg-lime text-xs">Concept preview</span>
        </div>
        <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-6xl mt-4 max-w-3xl rise rise-2">
          Reviews tell you what happened.{" "}
          <span className="marker">Rooms</span> tell you what&apos;s happening now.
        </h1>
        <p className="mt-6 text-lg text-ink-soft max-w-2xl rise rise-3">
          A room for your city, your postcode, your building — and the nightmares
          everyone&apos;s living through together. Part chat room, part
          neighbourhood watch, pure late-90s energy. Pick a room on the left and
          have a nose around.
        </p>
      </section>

      <section className="wrap pb-6">
        <RoomsClient />
        <p className="mt-5 eyebrow text-muted">
          Mock-up — rooms aren&apos;t live yet. Messages you send stay in your
          browser. This is here to show the idea.
        </p>
      </section>
    </>
  );
}
