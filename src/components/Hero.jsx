import { ArrowDown, Clock, Star } from "lucide-react";

// Bold, appetizing hero with a CTA that scrolls down to the menu (#menu).
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-red text-white">
      {/* warm decorative glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-yellow/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand-redDark/60 blur-3xl" />

      <div className="relative mx-auto max-w-2xl px-5 pb-12 pt-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
          <Star className="h-3.5 w-3.5 fill-brand-yellow text-brand-yellow" />
          Loved across Badhra
        </span>

        <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Badhra&apos;s Favorite Pizza,
          <span className="block text-brand-yellow">
            Delivered to Your WhatsApp.
          </span>
        </h1>

        <p className="mt-4 max-w-md text-white/90">
          Hand-tossed, oven-fresh & loaded with cheese. Pick your favourites and
          send the order straight to us on WhatsApp — no app, no fuss.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 font-bold text-ink shadow-soft transition hover:brightness-105 active:scale-95"
          >
            Order Now
            <ArrowDown className="h-5 w-5" />
          </a>
          <span className="inline-flex items-center gap-1.5 text-sm text-white/80">
            <Clock className="h-4 w-4" />
            Fresh in ~30 mins
          </span>
        </div>
      </div>
    </section>
  );
}
