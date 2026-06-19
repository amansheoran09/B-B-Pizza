import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";

// Sticky sub-nav under the header: a live search box plus a horizontally
// scrollable row of category pills. The active pill (driven by scrollspy in the
// parent) is kept scrolled into view.
export default function CategoryNav({
  categories,
  activeId,
  onSelect,
  query,
  setQuery,
}) {
  const railRef = useRef(null);
  const pillRefs = useRef({});

  // Keep the active pill centered — but scroll ONLY the horizontal rail, never
  // the window (scrollIntoView would also scroll the page vertically).
  useEffect(() => {
    const rail = railRef.current;
    const el = pillRefs.current[activeId];
    if (!rail || !el) return;
    const railRect = rail.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const delta =
      elRect.left - railRect.left - (rail.clientWidth - el.clientWidth) / 2;
    rail.scrollBy({ left: delta, behavior: "smooth" });
  }, [activeId]);

  return (
    <div className="sticky top-16 z-30 -mx-4 border-b border-black/5 bg-white/90 px-4 backdrop-blur-md sm:-mx-6 sm:px-6">
      <div className="flex items-center gap-3 py-3">
        {/* Search */}
        <div className="relative w-40 shrink-0 sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search menu…"
            aria-label="Search the menu"
            className="w-full rounded-full border border-black/10 bg-brand-cream/60 py-2 pl-9 pr-8 text-sm font-medium text-ink outline-none transition focus:border-brand-red/50 focus:bg-white focus:ring-2 focus:ring-brand-red/15"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-black/5"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Category pills */}
        <div
          ref={railRef}
          className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto"
        >
          {categories.map((c) => {
            const active = c.id === activeId;
            return (
              <button
                key={c.id}
                ref={(el) => (pillRefs.current[c.id] = el)}
                onClick={() => onSelect(c.id)}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  active
                    ? "bg-brand-red text-white shadow-soft"
                    : "bg-brand-cream text-ink/70 hover:bg-brand-sand hover:text-brand-red"
                }`}
              >
                {c.category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
