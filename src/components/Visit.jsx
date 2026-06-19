import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { RESTAURANT } from "../data/config";
import Reveal from "./Reveal";

// Faux street-map texture — reliable everywhere, no third-party iframe to break.
const MAP_TEXTURE = {
  backgroundColor: "#eef3ec",
  backgroundImage: [
    "linear-gradient(0deg, rgba(21,128,61,0.06) 1px, transparent 1px)",
    "linear-gradient(90deg, rgba(21,128,61,0.06) 1px, transparent 1px)",
    "linear-gradient(115deg, transparent 46%, rgba(200,16,46,0.18) 46%, rgba(200,16,46,0.18) 49%, transparent 49%)",
    "linear-gradient(200deg, transparent 60%, rgba(251,191,36,0.35) 60%, rgba(251,191,36,0.35) 63%, transparent 63%)",
  ].join(","),
  backgroundSize: "26px 26px, 26px 26px, 100% 100%, 100% 100%",
};

// Are we open right now? Mirrors the hours in config / JSON-LD schema.
function useOpenStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun … 6 = Sat
  const isWeekend = day === 0 || day === 6;
  const mins = now.getHours() * 60 + now.getMinutes();
  const open = 11 * 60; // 11:00 AM
  const close = isWeekend ? 23 * 60 + 30 : 23 * 60; // 11:30 PM wknd / 11:00 PM
  return mins >= open && mins < close;
}

export default function Visit() {
  const isOpen = useOpenStatus();

  return (
    <section id="visit" className="scroll-mt-24 bg-warm-fade">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal>
          <span className="kicker">
            <MapPin className="h-3.5 w-3.5" /> Visit Us
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Find us &amp; order in
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-5">
          {/* Info card */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-5 rounded-3xl border border-black/5 bg-white p-6 shadow-card">
              {/* Open status */}
              <span
                className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ${
                  isOpen
                    ? "bg-veg/10 text-veg"
                    : "bg-brand-red/10 text-brand-red"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isOpen ? "animate-pulse bg-veg" : "bg-brand-red"
                  }`}
                />
                {isOpen ? "Open now" : "Currently closed"}
              </span>

              <InfoRow icon={<MapPin className="h-5 w-5" />} title="Address">
                {RESTAURANT.address}, {RESTAURANT.city}, {RESTAURANT.state}{" "}
                {RESTAURANT.postalCode}
              </InfoRow>

              <InfoRow icon={<Phone className="h-5 w-5" />} title="Phone">
                <a
                  href={`tel:${RESTAURANT.phoneDial}`}
                  className="transition hover:text-brand-red"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </InfoRow>

              <InfoRow icon={<Clock className="h-5 w-5" />} title="Opening Hours">
                <ul className="space-y-0.5">
                  {RESTAURANT.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-6">
                      <span>{h.day}</span>
                      <span className="font-semibold text-ink">
                        {h.open} – {h.close}
                      </span>
                    </li>
                  ))}
                </ul>
              </InfoRow>

              <div className="mt-auto grid grid-cols-2 gap-3 pt-2">
                <a
                  href={`https://wa.me/${RESTAURANT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition hover:brightness-95 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-redDark active:scale-95"
                >
                  <Navigation className="h-4 w-4" />
                  Directions
                </a>
              </div>
            </div>
          </Reveal>

          {/* Map / location card */}
          <Reveal className="lg:col-span-3">
            <a
              href={RESTAURANT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={MAP_TEXTURE}
              className="group relative grid h-72 place-items-center overflow-hidden rounded-3xl border border-black/5 shadow-card lg:h-full"
            >
              {/* Pin */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <span className="grid h-14 w-14 animate-float place-items-center rounded-full bg-brand-red text-white shadow-glow ring-4 ring-white">
                  <MapPin className="h-7 w-7" />
                </span>
                <p className="mt-3 text-lg font-extrabold text-ink">
                  {RESTAURANT.name}
                </p>
                <p className="text-sm font-medium text-muted">
                  {RESTAURANT.address}, {RESTAURANT.city}, {RESTAURANT.state}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-red shadow-soft transition group-hover:bg-brand-red group-hover:text-white">
                  <Navigation className="h-4 w-4" />
                  Open in Google Maps
                </span>
              </div>
              {/* Soft vignette */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/60 to-transparent" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, title, children }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-cream text-brand-red">
        {icon}
      </span>
      <div className="text-sm text-muted">
        <p className="font-bold text-ink">{title}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </div>
  );
}
