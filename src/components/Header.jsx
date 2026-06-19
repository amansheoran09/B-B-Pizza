import { Pizza } from "lucide-react";
import { RESTAURANT } from "../data/config";

// Sticky top navigation: brand on the left, "View Menu" anchor on the right.
export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-black/5">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-red text-white shadow-soft">
            <Pizza className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            B&amp;B <span className="text-brand-red">Pizza</span>
          </span>
        </a>

        <a
          href="#menu"
          className="rounded-full bg-brand-cream px-4 py-2 text-sm font-semibold text-brand-redDark transition hover:bg-brand-yellow/30"
        >
          View Menu
        </a>
      </div>
    </header>
  );
}
