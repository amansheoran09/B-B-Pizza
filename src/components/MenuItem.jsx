import { useState } from "react";
import { ImageIcon, Minus, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { RESTAURANT } from "../data/config";

// A single menu item card. Shows the food photo (or a placeholder), name,
// price, description, and an "Add" button that turns into a qty stepper
// once the item is in the cart.
export default function MenuItem({ item }) {
  const { addItem, decrementItem, getQty } = useCart();
  const qty = getQty(item.id);

  // Fall back to the placeholder box if the remote image fails to load.
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = item.image && !imgFailed;

  return (
    <article className="flex gap-3 rounded-2xl border border-black/5 bg-white p-3 shadow-soft">
      {/* Placeholder image box (swap `item.image` in for a real <img> later) */}
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-brand-cream">
        {showImage ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-brand-red/40">
            <ImageIcon className="h-7 w-7" />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold leading-tight">{item.name}</h3>
          <span className="shrink-0 font-bold text-brand-red">
            {RESTAURANT.currency}
            {item.price}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-sm text-ink/60">
          {item.description}
        </p>

        <div className="mt-auto pt-2">
          {qty === 0 ? (
            <button
              onClick={() => addItem(item)}
              className="rounded-full bg-brand-red px-5 py-1.5 text-sm font-semibold text-white transition hover:bg-brand-redDark active:scale-95"
            >
              Add +
            </button>
          ) : (
            <div className="inline-flex items-center gap-3 rounded-full bg-brand-cream p-1">
              <button
                onClick={() => decrementItem(item.id)}
                aria-label={`Remove one ${item.name}`}
                className="grid h-7 w-7 place-items-center rounded-full bg-white text-brand-red shadow-sm transition active:scale-90"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-4 text-center text-sm font-bold">{qty}</span>
              <button
                onClick={() => addItem(item)}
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
