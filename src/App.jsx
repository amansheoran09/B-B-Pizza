import { useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Menu from "./components/Menu";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Visit from "./components/Visit";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import FloatingCart from "./components/FloatingCart";
import CartModal from "./components/CartModal";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  // Single piece of view state lives here: is the order modal open?
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />

      <main>
        <Hero />
        <Features />
        <Menu />
        <About />
        <Reviews />
        <Visit />
        <FAQ />
      </main>

      <Footer />

      {/* Floating cart + modal overlay + back-to-top */}
      <FloatingCart onOpen={() => setIsCartOpen(true)} />
      <CartModal open={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <ScrollToTop />
    </div>
  );
}
