import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { RESTAURANT } from "../data/config";

// Floating "View Order" bar — only visible when the cart has items.
export default function FloatingCart({ onOpen }) {
  const { totalItems, totalPrice } = useCart();

  if (totalItems === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:px-6">
      <button
        onClick={onOpen}
        className="animate-pop mx-auto flex w-full max-w-3xl items-center justify-between rounded-2xl bg-brand-red px-5 py-3.5 text-white shadow-cart ring-1 ring-white/10 transition hover:bg-brand-redDark active:scale-[0.99]"
      >
        <span className="flex items-center gap-3">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-white/15">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-yellow px-1 text-xs font-bold text-ink">
              {totalItems}
            </span>
          </span>
          <span className="font-bold">View Order</span>
        </span>
        <span className="font-extrabold">
          {RESTAURANT.currency}
          {totalPrice}
        </span>
      </button>
    </div>
  );
}
