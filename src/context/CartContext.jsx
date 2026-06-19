import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

// Cart survives reloads via localStorage so a half-built order isn't lost.
const STORAGE_KEY = "bb-pizza-cart";

const loadCart = () => {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

// ---------------------------------------------------------------------------
// Cart state lives entirely in local React state (no backend, no payments).
// It's exposed via Context so MenuItem cards, the floating button and the
// modal all read/write the same source of truth.
//
// Pizzas come in sizes (Regular/Medium/Large), so a cart line is keyed by
// item id + size label — two sizes of the same pizza are two separate lines.
//
// line shape: { lineId, item, size, qty }
//   size: { label, price } | null  (null for single-price items)
// cart shape: { [lineId]: line }
// ---------------------------------------------------------------------------

const CartContext = createContext(null);

// Build a stable key for a given item + chosen size.
export const lineIdFor = (item, size) =>
  size ? `${item.id}::${size.label}` : item.id;

// The effective unit price for a line (size price wins, else item.price).
const unitPrice = (line) => line.size?.price ?? line.item.price;

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { item, size = null } = action;
      const lineId = lineIdFor(item, size);
      const existing = state[lineId];
      return {
        ...state,
        [lineId]: {
          lineId,
          item,
          size,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    }
    case "DECREMENT": {
      const existing = state[action.lineId];
      if (!existing) return state;
      if (existing.qty <= 1) {
        const next = { ...state };
        delete next[action.lineId];
        return next;
      }
      return {
        ...state,
        [action.lineId]: { ...existing, qty: existing.qty - 1 },
      };
    }
    case "REMOVE": {
      const next = { ...state };
      delete next[action.lineId];
      return next;
    }
    case "CLEAR":
      return {};
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadCart);

  // Persist every change so the order is still there after a refresh.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* storage full or unavailable — non-critical */
    }
  }, [cart]);

  const value = useMemo(() => {
    const lines = Object.values(cart); // [{ lineId, item, size, qty }]
    const totalItems = lines.reduce((sum, l) => sum + l.qty, 0);
    const totalPrice = lines.reduce(
      (sum, l) => sum + unitPrice(l) * l.qty,
      0
    );

    return {
      cart,
      lines,
      totalItems,
      totalPrice,
      addItem: (item, size = null) => dispatch({ type: "ADD", item, size }),
      decrementItem: (lineId) => dispatch({ type: "DECREMENT", lineId }),
      removeItem: (lineId) => dispatch({ type: "REMOVE", lineId }),
      clearCart: () => dispatch({ type: "CLEAR" }),
      // How many of a specific item+size are in the cart.
      getQty: (item, size = null) => cart[lineIdFor(item, size)]?.qty ?? 0,
    };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Tiny hook so components don't import Context directly.
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a <CartProvider>");
  return ctx;
}
