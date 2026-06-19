import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import FloatingCart from "./components/FloatingCart";
import CartModal from "./components/CartModal";
import Footer from "./components/Footer";
import { MENU } from "./data/menu";

export default function App() {
  // Single piece of view state lives here: is the order modal open?
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-white">
      <Header />
      <Hero />

      {/* Digital menu, grouped by category */}
      <main id="menu" className="mx-auto max-w-2xl scroll-mt-16 px-4 pb-32 pt-8">
        <h2 className="mb-1 text-2xl font-extrabold tracking-tight">
          Our Menu
        </h2>
        <p className="mb-6 text-ink/50">
          Tap <span className="font-semibold text-brand-red">Add</span> to build
          your order.
        </p>

        {MENU.map((section) => (
          <MenuSection
            key={section.category}
            category={section.category}
            items={section.items}
          />
        ))}
      </main>

      <Footer />

      {/* Floating cart + modal overlay */}
      <FloatingCart onOpen={() => setIsCartOpen(true)} />
      <CartModal open={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
