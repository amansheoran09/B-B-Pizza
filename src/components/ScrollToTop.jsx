import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// Appears once the user scrolls past the hero; jumps back to the top.
export default function ScrollToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-24 right-4 z-40 grid h-11 w-11 place-items-center rounded-full bg-ink/85 text-white shadow-soft backdrop-blur transition hover:bg-ink active:scale-90 sm:right-6"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
