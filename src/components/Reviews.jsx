import { Quote, Star } from "lucide-react";
import { RESTAURANT, REVIEWS } from "../data/config";
import Reveal from "./Reveal";

function Stars({ n }) {
  return (
    <span className="flex items-center gap-0.5 text-brand-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < n ? "fill-current" : "fill-none text-black/15"}`}
        />
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="text-center">
          <span className="kicker mx-auto">
            <Star className="h-3.5 w-3.5 fill-current" /> Reviews
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Loved across Badhra
          </h2>
          <p className="mt-2 inline-flex items-center gap-2 text-muted">
            <span className="text-lg font-extrabold text-ink">
              {RESTAURANT.rating}
            </span>
            <Stars n={5} />
            <span>· {RESTAURANT.ratingCount}+ ratings</span>
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r, i) => (
            <Reveal
              key={r.name}
              delay={i * 80}
              className="flex flex-col rounded-2xl border border-black/5 bg-white p-5 shadow-card"
            >
              <Quote className="h-7 w-7 text-brand-yellow" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">
                “{r.text}”
              </p>
              <div className="mt-4 border-t border-black/5 pt-4">
                <Stars n={r.rating} />
                <p className="mt-2 text-sm font-bold text-ink">{r.name}</p>
                <p className="text-xs text-muted">{r.location}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
