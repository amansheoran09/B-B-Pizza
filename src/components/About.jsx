import { BadgeCheck, Heart, Leaf } from "lucide-react";
import { RESTAURANT } from "../data/config";
import Reveal from "./Reveal";

const ABOUT_IMG =
  "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?auto=format&fit=crop&w=900&q=80";

const STATS = [
  { value: `${new Date().getFullYear() - RESTAURANT.establishedYear}+`, label: "Years serving Badhra" },
  { value: `${RESTAURANT.ratingCount}+`, label: "Happy customers" },
  { value: "100%", label: "Pure vegetarian" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-warm-fade">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
        {/* Image */}
        <Reveal className="relative order-last lg:order-first">
          <div className="overflow-hidden rounded-3xl shadow-soft">
            <img
              src={ABOUT_IMG}
              alt="Chef hand-stretching fresh pizza dough"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-cardHover sm:-right-5">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-veg/10 text-veg">
              <Leaf className="h-6 w-6" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-extrabold text-ink">Pure Veg Kitchen</p>
              <p className="text-xs text-muted">Since {RESTAURANT.establishedYear}</p>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal>
          <span className="kicker">
            <Heart className="h-3.5 w-3.5" /> Our Story
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Made with love in the heart of Badhra
          </h2>
          <p className="mt-4 text-muted">
            What started in {RESTAURANT.establishedYear} as a small corner kitchen
            on Loharu Road has become Badhra&apos;s go-to spot for a proper slice.
            We knead our dough fresh every morning, layer on real cheese, and load
            every pizza with crisp, hand-cut veggies.
          </p>
          <p className="mt-3 text-muted">
            No frozen shortcuts, no fuss — just honest, hot, hand-tossed food made
            to order and sent straight to your door. That&apos;s the B&amp;B promise.
          </p>

          <ul className="mt-6 space-y-2.5">
            {[
              "Fresh dough kneaded daily, never frozen",
              "Generous cheese & premium toppings",
              "Quick, friendly local delivery",
            ].map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <BadgeCheck className="h-5 w-5 shrink-0 text-veg" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-black/5 pt-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-extrabold text-brand-red sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
