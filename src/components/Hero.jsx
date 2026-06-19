import { ArrowRight, Clock, Leaf, Phone, Star, Truck } from "lucide-react";
import { RESTAURANT } from "../data/config";

const HERO_IMG =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=80";

// Cinematic hero: full-bleed pizza photo, warm overlay, social proof, dual CTAs.
export default function Hero() {
  const badges = [
    { icon: <Leaf className="h-4 w-4" />, label: "100% Pure Veg" },
    { icon: <Clock className="h-4 w-4" />, label: `Ready in ~${RESTAURANT.avgPrepMinutes} min` },
    { icon: <Truck className="h-4 w-4" />, label: "Free Delivery" },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-brand-redDeep text-white">
      {/* Background photo + overlays */}
      <img
        src={HERO_IMG}
        alt="Wood-fired pizza fresh out of the oven"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
        loading="eager"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-redDeep/95 via-brand-redDark/80 to-brand-red/60" />
      <div className="absolute inset-0 -z-10 bg-hero-radial" />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16">
        <div className="max-w-2xl">
          {/* Rating chip */}
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold ring-1 ring-white/20 backdrop-blur">
            <span className="flex items-center gap-0.5 text-brand-yellow">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            {RESTAURANT.rating} · {RESTAURANT.ratingCount}+ happy customers
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Badhra&apos;s favourite pizza,
            <span className="mt-1 block text-gradient-warm">
              fresh out of the oven.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
            Hand-tossed, stone-baked and loaded with cheese. Build your order in
            seconds and send it straight to us on WhatsApp — no app, no sign-up,
            no fuss.
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-yellow px-7 py-3.5 text-base font-bold text-ink shadow-glow transition hover:brightness-105 active:scale-95"
            >
              Order Now
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={`tel:${RESTAURANT.phoneDial}`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-base font-bold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 active:scale-95"
            >
              <Phone className="h-5 w-5" />
              {RESTAURANT.phoneDisplay}
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {badges.map((b) => (
              <span
                key={b.label}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/90"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-brand-yellow ring-1 ring-white/15">
                  {b.icon}
                </span>
                {b.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Soft fade into the page background */}
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
