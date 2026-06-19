import { useEffect, useState } from "react";
import { Bike, Minus, Plus, ShoppingBag, Store, Trash2, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { RESTAURANT } from "../data/config";

const DETAILS_KEY = "bb-pizza-details";

const loadDetails = () => {
  try {
    return JSON.parse(localStorage.getItem(DETAILS_KEY)) || {};
  } catch {
    return {};
  }
};

// Order summary modal. Collects a few delivery details, then hands the order
// off to WhatsApp — no payment gateway, just a pre-filled message to the kitchen.
export default function CartModal({ open, onClose }) {
  const { lines, totalItems, totalPrice, addItem, decrementItem, removeItem } =
    useCart();

  const saved = loadDetails();
  const [orderType, setOrderType] = useState(saved.orderType || "delivery");
  const [name, setName] = useState(saved.name || "");
  const [address, setAddress] = useState(saved.address || "");
  const [addressError, setAddressError] = useState(false);

  // Remember the customer's details between visits.
  useEffect(() => {
    try {
      localStorage.setItem(
        DETAILS_KEY,
        JSON.stringify({ orderType, name, address })
      );
    } catch {
      /* ignore */
    }
  }, [orderType, name, address]);

  if (!open) return null;

  const isDelivery = orderType === "delivery";

  // --- Build the WhatsApp deep link ----------------------------------------
  // Compose a human-readable message, then URL-encode it so special characters
  // (&, newlines, ₹) survive. encodeURIComponent turns "&" -> %26, "\n" -> %0A.
  const sendViaWhatsApp = () => {
    if (isDelivery && !address.trim()) {
      setAddressError(true);
      return;
    }

    const itemList = lines
      .map((l) => {
        const unit = l.size?.price ?? l.item.price;
        const sizeLabel = l.size ? ` (${l.size.label})` : "";
        return `• ${l.qty}x ${l.item.name}${sizeLabel} — ${RESTAURANT.currency}${
          unit * l.qty
        }`;
      })
      .join("\n");

    const lines2 = [
      `Hello ${RESTAURANT.name}! I'd like to place an order:`,
      "",
      itemList,
      "",
      `Subtotal: ${RESTAURANT.currency}${totalPrice}`,
      `Order type: ${isDelivery ? "Home Delivery (Free)" : "Pickup / Takeaway"}`,
    ];
    if (name.trim()) lines2.push(`Name: ${name.trim()}`);
    if (isDelivery && address.trim()) lines2.push(`Address: ${address.trim()}`);
    lines2.push("", "Please confirm my order. 🍕");

    const url = `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(
      lines2.join("\n")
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
      <div className="animate-pop relative flex max-h-[88vh] w-full max-w-3xl flex-col rounded-t-3xl bg-white shadow-cart sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-red text-white">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold">Your Order</h2>
              <p className="text-sm text-muted">
                {totalItems} item{totalItems !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full bg-brand-cream text-ink/70 transition hover:bg-black/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-3">
          {lines.length === 0 ? (
            <div className="py-12 text-center">
              <ShoppingBag className="mx-auto h-10 w-10 text-brand-red/30" />
              <p className="mt-3 font-bold">Your cart is empty</p>
              <p className="mt-1 text-sm text-muted">
                Add a few dishes to get started.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-black/5">
                {lines.map(({ lineId, item, size, qty }) => {
                  const unit = size?.price ?? item.price;
                  return (
                    <li key={lineId} className="flex items-center gap-3 py-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">
                          {item.name}
                          {size && (
                            <span className="ml-1.5 rounded bg-brand-cream px-1.5 py-0.5 text-xs font-semibold text-brand-redDark">
                              {size.label}
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-muted">
                          {RESTAURANT.currency}
                          {unit} each
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-full bg-brand-cream p-1">
                        <button
                          onClick={() => decrementItem(lineId)}
                          aria-label={`Remove one ${item.name}`}
                          className="grid h-7 w-7 place-items-center rounded-full bg-white text-brand-red shadow-sm active:scale-90"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-4 text-center text-sm font-bold">
                          {qty}
                        </span>
                        <button
                          onClick={() => addItem(item, size)}
                          aria-label={`Add one more ${item.name}`}
                          className="grid h-7 w-7 place-items-center rounded-full bg-brand-red text-white shadow-sm active:scale-90"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <span className="w-16 text-right font-bold">
                        {RESTAURANT.currency}
                        {unit * qty}
                      </span>

                      <button
                        onClick={() => removeItem(lineId)}
                        aria-label={`Remove ${item.name} from order`}
                        className="grid h-8 w-8 place-items-center rounded-full text-ink/40 transition hover:bg-red-50 hover:text-brand-red"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Customer details */}
              <div className="mt-4 rounded-2xl bg-brand-cream/60 p-4">
                <p className="mb-2.5 text-sm font-bold text-ink">
                  Order details
                </p>

                {/* Order type toggle */}
                <div className="grid grid-cols-2 gap-2">
                  <TypeButton
                    active={isDelivery}
                    onClick={() => setOrderType("delivery")}
                    icon={<Bike className="h-4 w-4" />}
                    label="Delivery"
                  />
                  <TypeButton
                    active={!isDelivery}
                    onClick={() => setOrderType("pickup")}
                    icon={<Store className="h-4 w-4" />}
                    label="Pickup"
                  />
                </div>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-3 w-full rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-red/50 focus:ring-2 focus:ring-brand-red/15"
                />

                {isDelivery && (
                  <>
                    <textarea
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (e.target.value.trim()) setAddressError(false);
                      }}
                      placeholder="Delivery address (house no., landmark, area)"
                      rows={2}
                      className={`mt-2 w-full resize-none rounded-xl border bg-white px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 ${
                        addressError
                          ? "border-brand-red ring-brand-red/20"
                          : "border-black/10 focus:border-brand-red/50 focus:ring-brand-red/15"
                      }`}
                    />
                    {addressError && (
                      <p className="mt-1 text-xs font-semibold text-brand-red">
                        Please add a delivery address.
                      </p>
                    )}
                    <p className="mt-1.5 text-xs text-veg">
                      🚚 Free home delivery on this order.
                    </p>
                  </>
                )}
              </div>
            </>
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
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden="true"
              >
                <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.074-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              Send Order via WhatsApp
            </button>
            <p className="mt-2 text-center text-xs text-muted">
              Opens WhatsApp with your order pre-filled — confirm to place it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function TypeButton({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-bold transition ${
        active
          ? "border-brand-red bg-brand-red text-white shadow-sm"
          : "border-black/10 bg-white text-ink/70 hover:border-brand-red/40"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
