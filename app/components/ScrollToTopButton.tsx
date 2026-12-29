import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { textContent } from "../constants";

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 280);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={textContent.scrollToTop.ariaLabel}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#181615]/95 px-3.5 py-2 text-xs font-medium text-[#F5F2EB] shadow-lg backdrop-blur-xs transition-all duration-300 cursor-pointer hover:border-[#E85322]/70 hover:bg-[#181615] ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <span
        aria-hidden="true"
        className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E85322] text-white transition-transform duration-200 group-hover:-translate-y-0.5"
      >
        <ArrowUp className="h-3 w-3" />
      </span>
      <span className="font-mono text-[10px] tracking-[0.12em] uppercase">
        {textContent.scrollToTop.buttonText}
      </span>
    </button>
  );
}
