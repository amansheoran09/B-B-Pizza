import { MapPin, Phone, Pizza } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-4 bg-ink text-white/80">
      <div className="mx-auto max-w-2xl px-5 py-8">
        <div className="flex items-center gap-2 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-red">
            <Pizza className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold">
            B&amp;B <span className="text-brand-yellow">Pizza</span>
          </span>
        </div>

        <p className="mt-3 max-w-sm text-sm text-white/60">
          Fresh, hot & hand-tossed. Order on WhatsApp and we&apos;ll get cooking.
        </p>

        <div className="mt-5 grid gap-2 text-sm">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand-yellow" />
            Main Market, Badhra, Haryana
          </span>
          <span className="inline-flex items-center gap-2">
            <Phone className="h-4 w-4 text-brand-yellow" />
            Open daily · 11:00 AM – 11:00 PM
          </span>
        </div>

        <p className="mt-6 border-t border-white/10 pt-4 text-xs text-white/40">
          © {new Date().getFullYear()} B&amp;B Pizza. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
