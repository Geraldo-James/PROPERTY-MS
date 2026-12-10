import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      setIsVisible(scrollTop > 400);
      setScrollProgress(Math.min(progress, 100));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={isVisible ? 0 : -1}
      className={`group fixed bottom-7 right-6 z-[900] flex h-[58px] w-[58px] items-center justify-center rounded-full border border-white/20 bg-[#031A3D]/95 shadow-[0_8px_30px_rgba(3,26,61,0.25)] backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1.5 hover:bg-[#06366D] hover:shadow-[0_8px_22px_rgba(3,26,61,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0875E8] sm:bottom-9 sm:right-9 ${
        isVisible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-8 scale-90 opacity-0"
      }`}
    >
      {/* Outer progress ring */}
      <svg
        viewBox="0 0 58 58"
        className="absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="29"
          cy="29"
          r="26"
          fill="none"
          stroke="rgba(148,163,184,0.2)"
          strokeWidth="2"
        />

        <circle
          cx="29"
          cy="29"
          r="26"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 26}
          strokeDashoffset={
            2 * Math.PI * 26 * (1 - scrollProgress / 100)
          }
          className="transition-[stroke-dashoffset] duration-150 ease-out"
        />
      </svg>

      {/* Inner button */}
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-[#0875E8] to-[#06B6D4] text-white shadow-[0_4px_15px_rgba(8,117,232,0.35)] transition-all duration-300 group-hover:scale-90 group-hover:from-[#0875E8] group-hover:to-[#06B6D4]">
        <ArrowUp
          size={22}
          strokeWidth={2.4}
          className="transition-transform duration-300 group-hover:-translate-y-1"
        />
      </span>
    </button>
  );
}