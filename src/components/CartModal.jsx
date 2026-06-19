import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { RESTAURANT } from "../data/config";

// Order summary modal. Lets the user tweak quantities, then hands the order off
// to WhatsApp — no payment gateway, just a pre-filled message to the kitchen.
export default function CartModal({ open, onClose }) {
  const { lines, totalItems, totalPrice, addItem, decrementItem, removeItem } =
    useCart();

  if (!open) return null;

  // --- Build the WhatsApp deep link ----------------------------------------
  // We compose a human-readable message, then URL-encode it so special
  // characters (&, newlines, ₹) survive. encodeURIComponent turns "&" -> %26,
  // "\n" -> %0A, ":" -> %3A, etc. — exactly the format WhatsApp expects.
  const sendViaWhatsApp = () => {
    const itemList = lines
      .map(
        (l) =>
          `${l.qty}x ${l.item.name} - ${RESTAURANT.currency}${
            l.item.price * l.qty
          }`
      )
      .join("\n");

    const message =
      `Hello ${RESTAURANT.name}! I would like to order:\n` +
      `${itemList}\n\n` +
      `Total: ${RESTAURANT.currency}${totalPrice}\n\n` +
      `Please confirm my order.`;

    const url = `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Your order"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sheet / modal */}
      <div className="animate-pop relative flex max-h-[85vh] w-full max-w-2xl flex-col rounded-t-3xl bg-white shadow-cart sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
          <div>
            <h2 className="text-lg font-extrabold">Your Order</h2>
            <p className="text-sm text-ink/50">
              {totalItems} item{totalItems !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full bg-brand-cream text-ink/70 transition hover:bg-black/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Line items (scrollable) */}
        <div className="flex-1 overflow-y-auto px-5 py-3">
          {lines.length === 0 ? (
            <p className="py-10 text-center text-ink/50">Your cart is empty.</p>
          ) : (
            <ul className="divide-y divide-black/5">
              {lines.map(({ item, qty }) => (
                <li key={item.id} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{item.name}</p>
                    <p className="text-sm text-ink/50">
                      {RESTAURANT.currency}
                      {item.price} each
                    </p>
                  </div>

                  {/* qty stepper */}
                  <div className="inline-flex items-center gap-2 rounded-full bg-brand-cream p-1">
                    <button
                      onClick={() => decrementItem(item.id)}
                      aria-label={`Remove one ${item.name}`}
                      className="grid h-7 w-7 place-items-center rounded-full bg-white text-brand-red shadow-sm active:scale-90"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-4 text-center text-sm font-bold">
                      {qty}
                    </span>
                    <button
                      onClick={() => addItem(item)}
                      aria-label={`Add one more ${item.name}`}
                      className="grid h-7 w-7 place-items-center rounded-full bg-brand-red text-white shadow-sm active:scale-90"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <span className="w-16 text-right font-bold">
                    {RESTAURANT.currency}
                    {item.price * qty}
                  </span>

                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name} from order`}
                    className="grid h-8 w-8 place-items-center rounded-full text-ink/40 transition hover:bg-red-50 hover:text-brand-red"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / total + WhatsApp CTA */}
        {lines.length > 0 && (
          <div className="border-t border-black/5 px-5 py-4">
            <div className="mb-3 flex items-center justify-between text-lg">
              <span className="font-semibold text-ink/70">Total</span>
              <span className="font-extrabold text-brand-red">
                {RESTAURANT.currency}
                {totalPrice}
              </span>
            </div>

            <button
              onClick={sendViaWhatsApp}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 font-bold text-white shadow-soft transition hover:brightness-95 active:scale-[0.99]"
            >
              {/* Inline WhatsApp glyph (Lucide has no brand icon) */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden="true"
              >
                <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.074-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              Send Order via WhatsApp
            </button>
            <p className="mt-2 text-center text-xs text-ink/40">
              Opens WhatsApp with your order pre-filled — confirm to place it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
