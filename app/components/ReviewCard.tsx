import Image from "next/image";
import { ARCHETYPES, type Review } from "../data";

function Stars({ n }: { n: number }) {
  return (
    <span
      className="plate gap-0.5 !px-2 !py-1"
      aria-label={`${n} out of 5 stars`}
      role="img"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} filled={i < n} />
      ))}
    </span>
  );
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill={filled ? "var(--yellow)" : "none"}
      stroke="var(--ink)"
      strokeWidth="1.6"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.9 6.2 20.95l1.1-6.45-4.7-4.6 6.5-.95z" />
    </svg>
  );
}

export default function ReviewCard({ review }: { review: Review }) {
  const arch = review.archetype
    ? ARCHETYPES.find((a) => a.slug === review.archetype)
    : undefined;

  return (
    <article className="torn h-full">
      <div className="p-5 sm:p-6 h-full flex flex-col">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex flex-col gap-1.5 items-start">
            {review.unit && (
              <span className="plate text-sm">{review.unit}</span>
            )}
            <span className="plate text-lg">{review.town}</span>
            <span className="plate text-lg">{review.postcode}</span>
          </div>
          <Stars n={review.stars} />
        </div>

        <p className="eyebrow text-muted mt-5">How it went</p>
        <p className="mt-2 text-ink-soft leading-relaxed flex-1">{review.body}</p>

        {arch && (
          <div className="mt-5 pt-4 border-t border-black/10 flex items-center gap-3">
            <Image
              src={arch.img}
              alt=""
              width={52}
              height={52}
              className="h-12 w-12 object-contain shrink-0"
            />
            <div className="leading-tight">
              <p className="font-display text-lg">{arch.name}</p>
              <p className="eyebrow text-muted mt-0.5">Landlord type</p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
