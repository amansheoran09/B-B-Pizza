import {
  Clock,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { RESTAURANT } from "../data/config";

const QUICK_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "About Us", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#visit" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  const waLink = `https://wa.me/${RESTAURANT.whatsappNumber}`;

  return (
    <footer className="bg-ink text-white/75">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-10 sm:px-6 md:flex-row">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Hungry? Order in under 2 minutes.
            </h2>
            <p className="mt-1.5 text-sm text-white/60">
              Build your order and send it to us on WhatsApp — we&apos;ll start
              cooking right away.
            </p>
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-white shadow-soft transition hover:brightness-95 active:scale-95"
          >
            <MessageCircle className="h-5 w-5" />
            Order on WhatsApp
          </a>
        </div>
      </div>

      {/* Main */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-red">
              <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
                <path d="M16 5 L27 25 H5 Z" fill="#FBBF24" />
                <circle cx="16" cy="13" r="1.7" fill="#C8102E" />
                <circle cx="12" cy="19" r="1.7" fill="#C8102E" />
                <circle cx="20" cy="19" r="1.7" fill="#8E0B20" />
              </svg>
            </span>
            <span className="text-xl font-extrabold text-white">
              B&amp;B <span className="text-brand-yellow">Pizza</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Badhra&apos;s favourite 100% pure-veg pizzeria. Fresh, hot &
            hand-tossed since {RESTAURANT.establishedYear}.
          </p>
          <div className="mt-5 flex gap-3">
            <Social href={RESTAURANT.social.instagram} label="Instagram">
              <Instagram className="h-5 w-5" />
            </Social>
            <Social href={RESTAURANT.social.facebook} label="Facebook">
              <Facebook className="h-5 w-5" />
            </Social>
            <Social href={waLink} label="WhatsApp">
              <MessageCircle className="h-5 w-5" />
            </Social>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-brand-yellow">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
              <span>
                {RESTAURANT.address}, {RESTAURANT.city}, {RESTAURANT.state}{" "}
                {RESTAURANT.postalCode}
              </span>
            </li>
            <li>
              <a
                href={`tel:${RESTAURANT.phoneDial}`}
                className="flex items-center gap-2.5 transition hover:text-brand-yellow"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-yellow" />
                {RESTAURANT.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Hours
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {RESTAURANT.hours.map((h) => (
              <li key={h.day} className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                <span>
                  <span className="block text-white/80">{h.day}</span>
                  {h.open} – {h.close}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/45 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {RESTAURANT.name}. All rights reserved.
          </p>
          <p>Fresh, hot &amp; hand-tossed in {RESTAURANT.city}.</p>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white/80 transition hover:bg-brand-red hover:text-white"
    >
      {children}
    </a>
  );
}
