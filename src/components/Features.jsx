import { Flame, Leaf, Timer, Wallet } from "lucide-react";
import Reveal from "./Reveal";

const FEATURES = [
  {
    icon: <Flame className="h-6 w-6" />,
    title: "Stone-Baked Fresh",
    text: "Dough made daily and baked to order — never frozen, never reheated.",
  },
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "100% Pure Veg",
    text: "Every pizza, burger and shake on our menu is fully vegetarian.",
  },
  {
    icon: <Timer className="h-6 w-6" />,
    title: "Hot in ~30 Min",
    text: "Quick prep and fast local delivery so it reaches you piping hot.",
  },
  {
    icon: <Wallet className="h-6 w-6" />,
    title: "Easy WhatsApp Order",
    text: "No app or sign-up. Pay on delivery by cash or UPI — simple as that.",
  },
];

export default function Features() {
  return (
    <section className="bg-warm-fade">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 80}
              className="rounded-2xl border border-black/5 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-cardHover"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-cream text-brand-red">
                {f.icon}
              </span>
              <h3 className="mt-4 text-base font-extrabold tracking-tight">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {f.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
