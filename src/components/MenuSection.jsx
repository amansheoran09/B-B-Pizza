import MenuItem from "./MenuItem";

// Renders one category (e.g. "Veg Treat Pizzas") as a titled group of cards.
export default function MenuSection({ category, items }) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-center gap-3">
        <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
          {category}
        </h3>
        <span className="h-px flex-1 bg-gradient-to-r from-brand-yellow/70 to-transparent" />
        <span className="rounded-full bg-brand-cream px-2.5 py-0.5 text-xs font-bold text-brand-redDark">
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
