import { useEffect, useMemo, useRef, useState } from "react";
import { SearchX, UtensilsCrossed } from "lucide-react";
import { MENU } from "../data/menu";
import CategoryNav from "./CategoryNav";
import MenuSection from "./MenuSection";

// Turn "Veg Special Pizzas" -> "veg-special-pizzas" for anchor ids.
const slugify = (s) =>
  "cat-" + s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Pre-compute the slug once per category.
const SECTIONS = MENU.map((s) => ({ ...s, id: slugify(s.category) }));

export default function Menu() {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const sectionRefs = useRef({});

  // Filter items by name/description; drop categories with no matches.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SECTIONS;
    return SECTIONS.map((s) => ({
      ...s,
      items: s.items.filter(
        (it) =>
          it.name.toLowerCase().includes(q) ||
          (it.description || "").toLowerCase().includes(q)
      ),
    })).filter((s) => s.items.length > 0);
  }, [query]);

  const navCategories = filtered.map((s) => ({ id: s.id, category: s.category }));

  // Scrollspy: the active category is the last section whose top has crossed
  // just below the sticky header + nav.
  useEffect(() => {
    const OFFSET = 150; // header (64) + nav (~56) + breathing room
    let raf = 0;
    const compute = () => {
      raf = 0;
      let current = filtered[0]?.id;
      for (const s of filtered) {
        const el = sectionRefs.current[s.id];
        if (el && el.getBoundingClientRect().top <= OFFSET) current = s.id;
      }
      if (current) setActiveId(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [filtered]);

  const handleSelect = (id) => {
    setActiveId(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="menu" className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-16 pt-12 sm:px-6">
      <div className="mb-1 flex items-center justify-between gap-4">
        <div>
          <span className="kicker">
            <UtensilsCrossed className="h-3.5 w-3.5" /> Our Menu
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Freshly made, just for you
          </h2>
          <p className="mt-1.5 text-muted">
            Tap <span className="font-semibold text-brand-red">Add</span> to build
            your order, then send it on WhatsApp.
          </p>
        </div>
      </div>

      <CategoryNav
        categories={navCategories}
        activeId={activeId}
        onSelect={handleSelect}
        query={query}
        setQuery={setQuery}
      />

      <div className="pt-6">
        {filtered.length === 0 ? (
          <div className="grid place-items-center rounded-3xl border border-dashed border-black/10 bg-brand-cream/40 px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-brand-red/50" />
            <p className="mt-3 text-lg font-bold">No dishes match “{query}”</p>
            <p className="mt-1 text-sm text-muted">
              Try another keyword — like “paneer”, “shake” or “garlic”.
            </p>
            <button
              onClick={() => setQuery("")}
              className="mt-5 rounded-full bg-brand-red px-5 py-2 text-sm font-bold text-white transition hover:bg-brand-redDark"
            >
              Clear search
            </button>
          </div>
        ) : (
          filtered.map((sec) => (
            <div
              key={sec.id}
              id={sec.id}
              ref={(el) => (sectionRefs.current[sec.id] = el)}
              className="scroll-mt-[132px]"
            >
              <MenuSection category={sec.category} items={sec.items} />
            </div>
          ))
        )}
      </div>
    </section>
  );
}
