import { useState } from "react";
import { Flame, ImageIcon, Minus, Plus, Star } from "lucide-react";
import { useCart, lineIdFor } from "../context/CartContext";
import { RESTAURANT } from "../data/config";

// Standard Indian "pure veg" mark: green dot inside a green square.
function VegMark() {
  return (
    <span
      className="grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border border-veg"
      title="Pure veg"
      aria-label="Pure vegetarian"
    >
      <span className="h-2 w-2 rounded-full bg-veg" />
    </span>
  );
}

// A single menu item card: photo, name, price, description and an Add control.
// Sized items (pizzas) render a Regular/Medium/Large selector; price + cart
// quantity follow the selected size. Single-price items use a simple stepper.
export default function MenuItem({ item }) {
  const { addItem, decrementItem, getQty } = useCart();

  const hasSizes = Array.isArray(item.sizes) && item.sizes.length > 0;
  // Default selection: middle size for pizzas (a sensible "popular" default).
  const [size, setSize] = useState(
    hasSizes ? item.sizes[Math.floor(item.sizes.length / 2)] : null
  );

  const price = size ? size.price : item.price;
  const qty = getQty(item, size);

  const [imgFailed, setImgFailed] = useState(false);
  const showImage = item.image && !imgFailed;

  return (
    <article className="group flex gap-3.5 rounded-2xl border border-black/5 bg-white p-3 shadow-card transition hover:-translate-y-0.5 hover:shadow-cardHover sm:p-3.5">
      {/* Photo */}
      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-brand-cream">
        {showImage ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-brand-red/40">
            <ImageIcon className="h-7 w-7" />
          </div>
        )}
        {item.bestseller && (
          <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-brand-yellow px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-ink shadow-sm">
            <Star className="h-2.5 w-2.5 fill-current" />
            Bestseller
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <VegMark />
            <h4 className="truncate font-bold leading-tight text-ink">
              {item.name}
            </h4>
            {item.spicy && (
              <Flame
                className="h-4 w-4 shrink-0 text-brand-red"
                aria-label="Spicy"
              />
            )}
          </div>
          <span className="shrink-0 font-extrabold text-brand-red">
            {RESTAURANT.currency}
            {price}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-sm leading-snug text-muted">
          {item.description}
        </p>

        {/* Size selector for pizzas */}
        {hasSizes && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {item.sizes.map((s) => {
              const active = s.label === size.label;
              return (
                <button
                  key={s.label}
                  onClick={() => setSize(s)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? "border-brand-red bg-brand-red text-white"
                      : "border-black/10 bg-white text-ink/70 hover:border-brand-red/40"
                  }`}
                >
                  {s.label[0]} · {RESTAURANT.currency}
                  {s.price}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-auto pt-2.5">
          {qty === 0 ? (
            <button
              onClick={() => addItem(item, size)}
              className="rounded-full bg-brand-red px-6 py-1.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-redDark active:scale-95"
            >
              Add +
            </button>
          ) : (
            <div className="inline-flex items-center gap-3 rounded-full bg-brand-cream p-1">
              <button
                onClick={() => decrementItem(lineIdFor(item, size))}
                aria-label={`Remove one ${item.name}`}
                className="grid h-7 w-7 place-items-center rounded-full bg-white text-brand-red shadow-sm transition active:scale-90"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-4 text-center text-sm font-bold">{qty}</span>
              <button
                onClick={() => addItem(item, size)}
                aria-label={`Add one more ${item.name}`}
                className="grid h-7 w-7 place-items-center rounded-full bg-brand-red text-white shadow-sm transition active:scale-90"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
