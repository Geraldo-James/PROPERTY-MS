
import { ArrowRight, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function HomeCallToAction() {
  const navigate = useNavigate();

  const handleExplorePropertyMS = () => {
    navigate("/features");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="px-5 pb-12 pt-12 sm:px-8 sm:pb-16 lg:px-10">
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 overflow-hidden rounded-[25px] bg-linear-to-r from-[#031A3D] via-[#06366D] to-[#0875E8] px-6 py-8 text-white shadow-[0_18px_45px_rgba(3,26,61,0.16)] sm:rounded-[30px] sm:px-9 sm:py-9 lg:flex-row lg:items-center lg:px-8 lg:py-9">

        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-12 -top-28 h-72 w-72 rounded-full border border-blue-300/20" />
        <div className="pointer-events-none absolute -right-5 -top-20 h-64 w-64 rounded-full border border-blue-300/20" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-linear-to-l from-blue-500/10 to-transparent" />

        {/* CTA text */}
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Manage your properties with confidence
          </h2>

          <p className="mt-2 text-sm leading-6 text-blue-100 sm:text-base">
            Simplify property management, stay on top of payments and manage
            your tenants all in one place with PropertyMS.
          </p>
        </div>

        {/* CTA button */}
        <button
          type="button"
          onClick={handleExplorePropertyMS}
          className="group relative z-10 inline-flex shrink-0 items-center gap-3 rounded-full bg-linear-to-r from-blue-600 to-cyan-400 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Explore PropertyMS
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>

        {/* Decorative logo icon */}
        <div className="pointer-events-none absolute -bottom-12 -right-3 hidden h-40 w-40 items-center justify-center rounded-full border border-blue-300/20 text-blue-400/30 lg:flex">
          <Home size={105} strokeWidth={1.2} />
        </div>

      </div>
    </section>
  );
}
