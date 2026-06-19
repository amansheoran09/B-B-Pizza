import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* CartProvider wraps the app so any component can read/update the cart.
        This keeps cart logic in one place, ready for a future backend swap. */}
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);
