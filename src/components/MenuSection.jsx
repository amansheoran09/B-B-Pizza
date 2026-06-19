import MenuItem from "./MenuItem";

// Renders one category (e.g. "Pizzas") as a titled group of MenuItem cards.
export default function MenuSection({ category, items }) {
  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center gap-3">
        <h2 className="text-xl font-extrabold tracking-tight">{category}</h2>
        <span className="h-px flex-1 bg-gradient-to-r from-brand-yellow/60 to-transparent" />
        <span className="rounded-full bg-brand-cream px-2.5 py-0.5 text-xs font-semibold text-brand-redDark">
          {items.length} items
        </span>
      </div>

      <div className="grid gap-3">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
