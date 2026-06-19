import { createContext, useContext, useMemo, useReducer } from "react";

// ---------------------------------------------------------------------------
// Cart state lives entirely in local React state (no backend, no payments).
// It's exposed via Context so MenuItem cards, the floating button and the
// modal all read/write the same source of truth.
//
// cart shape: { [itemId]: { item, qty } }
// ---------------------------------------------------------------------------

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { item } = action;
      const existing = state[item.id];
      return {
        ...state,
        [item.id]: { item, qty: existing ? existing.qty + 1 : 1 },
      };
    }
    case "DECREMENT": {
      const existing = state[action.id];
      if (!existing) return state;
      if (existing.qty <= 1) {
        const next = { ...state };
        delete next[action.id];
        return next;
      }
      return {
        ...state,
        [action.id]: { ...existing, qty: existing.qty - 1 },
      };
    }
    case "REMOVE": {
      const next = { ...state };
      delete next[action.id];
      return next;
    }
    case "CLEAR":
      return {};
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, {});

  const value = useMemo(() => {
    const lines = Object.values(cart); // [{ item, qty }]
    const totalItems = lines.reduce((sum, l) => sum + l.qty, 0);
    const totalPrice = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);

    return {
      cart,
      lines,
      totalItems,
      totalPrice,
      addItem: (item) => dispatch({ type: "ADD", item }),
      decrementItem: (id) => dispatch({ type: "DECREMENT", id }),
      removeItem: (id) => dispatch({ type: "REMOVE", id }),
      clearCart: () => dispatch({ type: "CLEAR" }),
      // Convenience: how many of a single item are in the cart
      getQty: (id) => cart[id]?.qty ?? 0,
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
