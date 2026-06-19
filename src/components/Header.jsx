import { Phone, Leaf } from "lucide-react";
import { RESTAURANT } from "../data/config";

const NAV = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#visit" },
];

// Sticky top navigation: brand mark, section links and a tap-to-call button.
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-red text-white shadow-glow">
            <Logo />
          </span>
          <span className="leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-ink">
              B&amp;B <span className="text-brand-red">Pizza</span>
            </span>
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] text-muted sm:block">
              {RESTAURANT.city} • Est. {RESTAURANT.establishedYear}
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-ink/70 transition hover:bg-brand-cream hover:text-brand-red"
            >
              {n.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {RESTAURANT.pureVeg && (
            <span className="hidden items-center gap-1.5 rounded-full border border-veg/30 bg-veg/10 px-3 py-1.5 text-xs font-bold text-veg sm:inline-flex">
              <Leaf className="h-3.5 w-3.5" />
              Pure Veg
            </span>
          )}
          <a
            href={`tel:${RESTAURANT.phoneDial}`}
            className="inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-2 text-sm font-bold text-white shadow-soft transition hover:bg-brand-redDark active:scale-95"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Call to Order</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </header>
  );
}

// Inline pizza-slice mark (keeps brand consistent with the favicon).
function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
      <path d="M16 5 L27 25 H5 Z" fill="#FBBF24" />
      <circle cx="16" cy="13" r="1.7" fill="#C8102E" />
      <circle cx="12" cy="19" r="1.7" fill="#C8102E" />
      <circle cx="20" cy="19" r="1.7" fill="#8E0B20" />
    </svg>
  );
}
