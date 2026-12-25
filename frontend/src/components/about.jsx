import {
  ArrowRight,
  ArrowUpRight,
  Target,
  Eye,
  Zap,
  ShieldCheck,
  Users,
  TrendingUp,
  Home,
  House,
  Building2,
  CreditCard,
  BarChart3,
  Sparkles,
  HeartHandshake,
  BookOpen,
  Compass,
  Gem,
  Layers3,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const values = [
  {
    title: "Simplicity",
    description:
      "Managing properties should feel straightforward. We make it easier to organize information and handle everyday tasks without unnecessary complexity.",
    Icon: Zap,
    number: "01",
    highlight: "Less complexity",
  },
  {
    title: "Trust",
    description:
      "We believe people deserve a dependable experience, with clear information and reliable records they can feel confident using.",
    Icon: ShieldCheck,
    number: "02",
    highlight: "Confidence in every record",
  },
  {
    title: "Accountability",
    description:
      "Good management starts with responsibility. We value accurate records, clear processes and keeping important details organized.",
    Icon: Users,
    number: "03",
    highlight: "Clarity and responsibility",
  },
  {
    title: "Continuous Growth",
    description:
      "We keep learning and improving so PropertyMS can respond to people's needs and deliver a better experience over time.",
    Icon: TrendingUp,
    number: "04",
    highlight: "Always improving",
  },
];

const platformFeatures = [
  {
    title: "Property & Unit Management",
    description:
      "Organize your properties, manage units and keep important details in one place.",
    image: "/images/card_img_1.png",
    Icon: Building2,
    number: "01",
  },
  {
    title: "Tenant & Tenancy Management",
    description:
      "Keep tenant information, tenancy records and lease details organized.",
    image: "/images/card_img_2.png",
    Icon: Users,
    number: "02",
  },
  {
    title: "Payment Tracking",
    description:
      "Keep track of rent payments, payment records and outstanding balances.",
    image: "/images/card_img_3.png",
    Icon: CreditCard,
    number: "03",
  },
  {
    title: "Reports & Analytics",
    description:
      "Understand your property operations with useful information and reports.",
    image: "/images/card_img_4.png",
    Icon: BarChart3,
    number: "04",
  },
];

function SectionBadge({
  children,
  Icon = Sparkles,
  textClassName = "",
}) {
  return (
    <span className="group inline-flex items-center gap-3 rounded-full border border-blue-100/90 bg-white/90 py-1.5 pl-1.5 pr-5 text-sm font-medium tracking-wide text-[#0B1B3A] shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-[0_8px_22px_rgba(37,99,235,0.14)]">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-600/25 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-blue-700">
        <Icon size={21} strokeWidth={2.2} />
      </span>

      <span
        className={`transition-colors duration-300 group-hover:text-blue-700 ${textClassName}`}
      >
        {children}
      </span>
    </span>
  );
}

function ImageFrame({
  src,
  alt,
  className = "",
  imageClassName = "",
}) {
  return (
    <div
      className={`group relative isolate overflow-hidden bg-linear-to-br from-blue-100 via-white to-sky-100 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${imageClassName}`}
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#061C40]/15 via-transparent to-white/10" />
    </div>
  );
}

function SectionHeading({
  badge,
  title,
  description,
  Icon = Sparkles,
  align = "center",
  titleClassName = "",
  containerClassName = "",
}) {
  const isLeftAligned = align === "left";

  return (
    <div
      className={`mx-auto max-w-2xl ${
        isLeftAligned ? "ml-0 text-left" : "text-center"
      } ${containerClassName}`}
    >
      <SectionBadge Icon={Icon}>{badge}</SectionBadge>

      <h2
        className={`mt-5 text-3xl font-extrabold tracking-[-0.04em] text-[#0B1B3A] ${
          isLeftAligned
            ? "text-left text-4xl leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-5xl xl:text-6xl"
            : "sm:text-4xl lg:text-[2.6rem]"
        } ${titleClassName}`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base ${
            isLeftAligned ? "text-left" : "mx-auto"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function AboutPage() {
  const storyImageRef = useRef(null);
  const [storyImageVisible, setStoryImageVisible] = useState(false);

  useEffect(() => {
    const imageElement = storyImageRef.current;

    if (!imageElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStoryImageVisible(true);
          observer.unobserve(imageElement);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(imageElement);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative isolate overflow-hidden bg-[#F8FBFF] text-[#0B1B3A]">
      <style>{`
        @keyframes storyReveal {
          from {
            opacity: 0;
            transform: translateY(35px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes storyFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        /* Hero icon entrance animation */
        @keyframes heroIconEntrance {
          from {
            opacity: 0;
            transform: translateY(35px) scale(0.75);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Continuous floating animation */
        @keyframes heroIconFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        .hero-icon-float {
          opacity: 0;
          animation:
            heroIconEntrance 850ms cubic-bezier(0.22, 1, 0.36, 1) both,
            heroIconFloat 4s ease-in-out 850ms infinite;
        }

        .hero-icon-delay-1 {
          animation-delay: 0.15s, 1s;
        }

        .hero-icon-delay-2 {
          animation-delay: 0.3s, 1.15s;
        }

        .hero-icon-delay-3 {
          animation-delay: 0.45s, 1.3s;
        }

        .hero-icon-delay-4 {
          animation-delay: 0.6s, 1.45s;
        }

        .hero-icon-delay-5 {
          animation-delay: 0.75s, 1.6s;
        }

        .hero-icon-delay-6 {
          animation-delay: 0.9s, 1.75s;
        }

        .hero-icon-delay-7 {
          animation-delay: 1.05s, 1.9s;
        }

        .hero-icon-delay-8 {
          animation-delay: 1.2s, 2.05s;
        }

        @media (prefers-reduced-motion: reduce) {
          .story-image-motion,
          .hero-icon-float {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }

          .story-image-motion img {
            transition: none !important;
          }
        }
      `}</style>

      <div className="pointer-events-none absolute -left-48 top-40 -z-10 h-125 w-125 rounded-full bg-blue-200/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-48 top-[35%] -z-10 h-125 w-125 rounded-full bg-cyan-200/20 blur-[120px]" />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden border-b border-blue-200/15 bg-[#07172E] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#061326] via-[#0B1B3A] to-[#102B50]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 78% 38%, rgba(37,99,235,0.22), transparent 38%), radial-gradient(ellipse at 10% 100%, rgba(8,145,178,0.13), transparent 42%), radial-gradient(ellipse at 55% 0%, rgba(59,130,246,0.08), transparent 35%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)",
            backgroundSize: "68px 68px",
            maskImage: "linear-gradient(to bottom, black, transparent 95%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-px w-full bg-linear-to-r from-transparent via-blue-300/40 to-transparent"
        />

        {/* Hero architectural illustration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] overflow-hidden lg:block"
        >
          <div className="absolute right-[12%] top-[12%] h-105 w-105 rounded-full bg-blue-500/[0.09] blur-[90px]" />

          <div className="absolute right-[7%] top-[12%] h-[76%] w-[76%] rounded-tl-[150px] border-l border-t border-blue-200/15" />

          <div className="absolute right-[12%] top-[17%] h-[66%] w-[66%] rounded-tl-[120px] border-l border-t border-white/[0.06]" />

          {/* Main building icon */}
          <div className="hero-icon-float absolute right-[23%] top-[42%] flex h-52 w-52 -translate-y-1/2 items-center justify-center rounded-[42px] border border-blue-200/20 bg-linear-to-br from-[#173A66]/90 via-[#102B50]/90 to-[#0A203D]/95 text-blue-200 shadow-[0_30px_90px_rgba(0,0,0,0.3)] backdrop-blur-xl">
            <div className="absolute inset-3 rounded-[32px] border border-white/[0.06]" />
            <Building2 size={112} strokeWidth={1.05} />
          </div>

          {/* Upper-left supporting icon */}
          <div className="hero-icon-float hero-icon-delay-1 absolute left-[35%] top-[27%] flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-200/20 bg-[#102B50]/90 text-cyan-200 shadow-[0_15px_35px_rgba(0,0,0,0.2)] backdrop-blur-xl">
            <Layers3 size={29} strokeWidth={1.4} />
          </div>

          {/* Lower-left supporting icon */}
          <div className="hero-icon-float hero-icon-delay-2 absolute left-[35%] bottom-[48%] flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-200/20 bg-[#102B50]/90 text-blue-200 shadow-[0_15px_35px_rgba(0,0,0,0.2)] backdrop-blur-xl">
            <ShieldCheck size={29} strokeWidth={1.4} />
          </div>

          {/* Supporting property icon */}
          <div className="hero-icon-float hero-icon-delay-3 absolute right-[13%] top-[22%] flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-200/20 bg-[#102B50]/90 text-blue-200 shadow-[0_15px_35px_rgba(0,0,0,0.2)] backdrop-blur-xl">
            <House size={29} strokeWidth={1.4} />
          </div>

          {/* Supporting people icon */}
          <div className="hero-icon-float hero-icon-delay-4 absolute bottom-[22%] right-[13%] flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-200/20 bg-[#102B50]/90 text-cyan-200 shadow-[0_15px_35px_rgba(0,0,0,0.2)] backdrop-blur-xl">
            <Users size={29} strokeWidth={1.4} />
          </div>

          {/* Analytics icon */}
          <div className="hero-icon-float hero-icon-delay-5 absolute bottom-[19%] right-[43%] flex h-14 w-14 items-center justify-center rounded-xl border border-blue-200/15 bg-[#102B50]/90 text-blue-200/90 shadow-lg backdrop-blur-xl">
            <BarChart3 size={25} strokeWidth={1.4} />
          </div>

          {/* Payment icon */}
          <div className="hero-icon-float hero-icon-delay-6 absolute right-[5%] top-[43%] flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-200/20 bg-[#102B50]/90 text-cyan-200 shadow-lg backdrop-blur-xl">
            <CreditCard size={25} strokeWidth={1.4} />
          </div>

          {/* Security icon */}
          <div className="hero-icon-float hero-icon-delay-7 absolute bottom-[10%] right-[30%] flex h-14 w-14 items-center justify-center rounded-xl border border-blue-200/20 bg-[#102B50]/90 text-blue-200 shadow-lg backdrop-blur-xl">
            <ShieldCheck size={25} strokeWidth={1.4} />
          </div>

          {/* Additional layers icon */}
          <div className="hero-icon-float hero-icon-delay-8 absolute right-[35%] top-[14%] flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-200/20 bg-[#102B50]/90 text-cyan-200 shadow-lg backdrop-blur-xl">
            <Layers3 size={25} strokeWidth={1.4} />
          </div>

          <div className="absolute right-[20%] top-[34%] h-px w-16 rotate-45 bg-linear-to-r from-blue-300/40 to-transparent" />

          <div className="absolute bottom-[34%] right-[20%] h-px w-16 -rotate-45 bg-linear-to-r from-cyan-300/35 to-transparent" />

          <div className="absolute right-[35%] top-[19%] h-2 w-2 rounded-full bg-blue-300/70 shadow-[0_0_18px_rgba(96,165,250,0.6)]" />

          <div className="absolute bottom-[18%] right-[30%] h-1.5 w-1.5 rounded-full bg-cyan-300/70 shadow-[0_0_15px_rgba(103,232,249,0.5)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-8 sm:px-8 sm:pb-10 sm:pt-10 lg:px-12 lg:pb-10 lg:pt-12">
          <div className="relative z-10 max-w-3xl animate-[heroFloatUp_1s_ease-out_both]">
            <div className="mb-7 inline-flex items-center gap-3 border-l-2 border-blue-400 pl-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-blue-300">
                PropertyMS
              </span>

              <span className="h-px w-9 bg-blue-300/50" />

              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
                A better way to manage
              </span>
            </div>

            <h1 className="mt-0 text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.8rem]">
              Making property management
              <span className="mt-2 block font-light text-blue-300">
                clearer and more connected.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              PropertyMS brings the essential parts of property management
              into one organized platform. We are building a simpler way
              for landlords, property managers and tenants to manage
              properties, units, tenancies and payments.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-blue-400" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/55">
                Designed around better management
              </span>
            </div>
          </div>

          {/* Hero image and approach card */}
          <div className="relative z-10 mt-12 grid grid-cols-1 gap-5 animate-[heroFloatUp_1s_ease-out_both] sm:grid-cols-[1.35fr_0.65fr] sm:items-stretch lg:mt-14 lg:grid-cols-[1.4fr_0.6fr] lg:gap-6">
            {/* Main image */}
            <div className="group relative isolate min-h-60 overflow-hidden rounded-[26px] border border-white/15 bg-[#102B50] shadow-[0_25px_65px_rgba(0,0,0,0.25)] sm:min-h-80">
              <img
                src="/images/About_hero_img1.png"
                alt="Modern property managed through PropertyMS"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#061326]/30 via-transparent to-transparent" />
            </div>

            {/* Our approach card */}
            <div className="relative flex min-h-60 flex-col justify-between overflow-hidden rounded-[26px] border border-blue-200/20 bg-linear-to-br from-[#12345D] via-[#0D294C] to-[#091D37] p-6 text-white shadow-[0_25px_65px_rgba(0,0,0,0.2)] sm:min-h-80 sm:p-7 lg:p-8">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-blue-200/10" />

              <div className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 rounded-full border border-cyan-200/10" />

              <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 bg-linear-to-tl from-blue-500/10 to-transparent" />

              <div className="relative flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200/20 bg-blue-400/10 text-blue-200 shadow-inner">
                  <HeartHandshake size={28} strokeWidth={1.5} />
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200/50">
                  Our approach
                </span>
              </div>

              <div className="relative mt-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-cyan-300">
                  People and properties
                </p>

                <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-[1.7rem]">
                  Better organization for everyone involved.
                </h2>

                <p className="mt-4 text-sm leading-7 text-blue-100/75">
                  Bringing property information and everyday management
                  activities together in one connected place.
                </p>

                <div className="mt-6 flex items-center gap-2">
                  <span className="h-1 w-8 rounded-full bg-blue-400" />
                  <span className="h-1 w-3 rounded-full bg-cyan-300/70" />
                  <span className="h-1 w-1 rounded-full bg-white/40" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="border-y border-blue-100/80 bg-white/75 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionBadge
                Icon={HeartHandshake}
                textClassName="font-semibold tracking-wide text-blue-700"
              >
                Designed with you in mind
              </SectionBadge>

              <h2 className="mt-6 max-w-xl text-4xl font-extrabold leading-[1.2] tracking-[-0.04em] text-[#0B1B3A] sm:text-[2.8rem] lg:text-[3rem]">
                Spend less time managing records. More time managing{" "}
                <span className="bg-linear-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  what matters.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm font-medium leading-7 tracking-[0.01em] text-slate-600 sm:text-base">
                From keeping property details in order to following rent
                payments and tenancy records, PropertyMS brings the everyday
                tasks of property management into one clearer, more connected
                workspace.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Less scattered information",
                  description:
                    "Keep property, unit and tenant records organized.",
                  Icon: Building2,
                },
                {
                  title: "Clearer payment records",
                  description:
                    "Keep payment information accessible and easier to follow.",
                  Icon: CreditCard,
                },
                {
                  title: "Better organization",
                  description:
                    "Manage tenancy information with more structure.",
                  Icon: Users,
                },
                {
                  title: "Useful insights",
                  description:
                    "Get a clearer view of your property operations.",
                  Icon: BarChart3,
                },
              ].map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="group relative isolate overflow-hidden rounded-2xl border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-5 shadow-[0_10px_30px_rgba(15,35,70,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:from-white hover:via-white hover:to-[#F0F6FF] hover:shadow-[0_18px_40px_rgba(15,45,90,0.11)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full border border-blue-100/80 bg-linear-to-br from-blue-100/50 to-cyan-100/20 opacity-70 transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="relative mt-4 text-base font-bold text-[#0B1B3A]">
                    {title}
                  </h3>

                  <p className="relative mt-2 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section
        id="our-story"
        className="mx-auto max-w-328 px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="relative w-full">
            <div className="pointer-events-none absolute -left-8 top-12 h-48 w-48 rounded-full bg-blue-200/50 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-8 right-0 h-48 w-48 rounded-full bg-cyan-200/60 blur-3xl" />

            <div
              ref={storyImageRef}
              className={`story-image-motion relative rounded-3xl border border-white/80 bg-white p-1 shadow-[0_20px_60px_rgba(11,45,91,0.13)] ring-1 ring-blue-100/40 transition-shadow duration-500 hover:shadow-[0_28px_70px_rgba(11,45,91,0.19)] sm:rounded-[28px] ${
                storyImageVisible
                  ? "opacity-100"
                  : "translate-y-8 scale-[0.97] opacity-0"
              }`}
              style={
                storyImageVisible
                  ? {
                      animation:
                        "storyReveal 850ms cubic-bezier(0.22, 1, 0.36, 1) both, storyFloat 5s ease-in-out 850ms infinite",
                    }
                  : undefined
              }
            >
              <div className="group relative aspect-4/3 overflow-hidden rounded-[19px] bg-linear-to-br from-[#DCEBFF] via-white to-[#DDF7FF] sm:rounded-[23px] lg:aspect-[5/5.2]">
                <img
                  src="/images/idea_behind_pms.png"
                  alt="Property manager working on a laptop"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#031735]/55 via-[#031735]/15 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 text-left sm:p-7 lg:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur-md sm:text-xs">
                    <HeartHandshake size={14} />
                    People first
                  </span>

                  <h3 className="mt-3 max-w-sm text-left text-2xl font-extrabold leading-tight tracking-tight text-white drop-shadow-sm sm:text-3xl">
                    Built around people.
                  </h3>

                  <p className="mt-1.5 text-left text-sm font-medium text-blue-50/90 sm:text-base">
                    A simpler property experience.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative pt-3 text-left lg:pt-0">
            <SectionBadge Icon={BookOpen}>
              The idea behind PropertyMS
            </SectionBadge>

            <h2 className="mt-6 text-left text-3xl font-extrabold leading-[1.14] tracking-[-0.045em] text-[#0B1B3A] sm:text-4xl lg:text-[2.85rem] xl:text-[3rem]">
              Property management is about more than buildings.
              <span className="mt-1 block bg-linear-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                It is about people.
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-left text-sm leading-7 text-slate-600 sm:mt-7 sm:space-y-5 sm:text-base sm:leading-8">
              <p>
                Behind every property is a person: a landlord protecting an
                investment, a tenant looking for a place to feel at home, and a
                manager keeping everything running smoothly. PropertyMS is being
                built with all of them in mind.
              </p>

              <p>
                We understand how quickly property information can become
                scattered across documents, messages and spreadsheets. Keeping
                track of units, tenants, tenancy details and rent payments
                should not have to feel like a separate challenge every day.
              </p>

              <p>
                That is why our idea is simple: bring the essential parts of
                property management into one connected, easy-to-follow
                workspace. So people can spend less time searching for
                information and more time making confident decisions and
                looking after what matters.
              </p>
            </div>

            <a
              href="#our-mission"
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#0B1B3A] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(11,27,58,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-[0_15px_32px_rgba(37,99,235,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              Discover what drives us
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight size={16} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Our Purpose and Direction */}
      <section
        id="our-mission"
        className="relative isolate overflow-hidden bg-linear-to-br from-[#071D40] via-[#092D5B] to-[#0754A3] py-16 text-white sm:py-20"
      >
        <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-400/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-300/10 blur-[110px]" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-11 max-w-5xl text-left sm:mb-14">
            <SectionBadge Icon={Compass}>
              Our purpose, our direction
            </SectionBadge>

            <h2 className="mt-6 max-w-5xl text-left text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl lg:text-5xl xl:text-6xl">
              Making property management work better for everyone.
            </h2>

            <p className="mt-5 max-w-3xl text-left text-base leading-8 text-blue-100/80 sm:text-lg">
              We are guided by a clear purpose: make managing properties
              easier to understand, simpler to organize and more dependable
              in everyday use.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {/* Mission card */}
            <article className="group relative flex min-h-92.5 flex-col overflow-hidden rounded-[26px] border border-white/15 bg-linear-to-br from-white/12 via-white/[0.07] to-white/[0.035] p-7 shadow-[0_18px_45px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-blue-200/35 hover:shadow-[0_25px_55px_rgba(0,0,0,0.2)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-7 -top-7 text-white/4.5 transition-all duration-700 group-hover:rotate-6 group-hover:scale-105 group-hover:text-white/7.5"
              >
                <Target size={190} strokeWidth={0.8} />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-white/[0.07]"
              />

              <div className="relative flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200/20 bg-blue-300/15 text-cyan-200 shadow-[0_8px_25px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:border-cyan-200/40 group-hover:bg-cyan-300/20">
                  <Target size={27} strokeWidth={1.7} />
                </div>

                <span className="text-xs font-bold tracking-[0.2em] text-white/35">
                  01
                </span>
              </div>

              <div className="relative mt-9">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                  What we do
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
                  Our Mission
                </h3>

                <p className="mt-4 text-sm leading-7 text-blue-100/80">
                  To simplify property management through accessible and
                  innovative technology, helping landlords, tenants and
                  property teams manage their responsibilities more
                  efficiently.
                </p>
              </div>

              <div className="relative mt-auto pt-8">
                <div className="h-px w-full bg-linear-to-r from-blue-300/30 via-white/15 to-transparent" />

                <p className="mt-4 text-xs font-medium text-blue-200/80">
                  Simpler everyday management
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-0.75 w-0 bg-linear-to-r from-blue-400 to-cyan-300 transition-all duration-500 group-hover:w-full" />
            </article>

            {/* Vision card */}
            <article className="group relative flex min-h-92.5 flex-col overflow-hidden rounded-[26px] border border-white/15 bg-linear-to-br from-white/12 via-white/[0.07] to-white/[0.035] p-7 shadow-[0_18px_45px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-cyan-200/35 hover:shadow-[0_25px_55px_rgba(0,0,0,0.2)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-7 -top-7 text-white/4.5 transition-all duration-700 group-hover:rotate-6 group-hover:scale-105 group-hover:text-white/7.5"
              >
                <Eye size={190} strokeWidth={0.8} />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-white/[0.07]"
              />

              <div className="relative flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-200/20 bg-cyan-300/15 text-cyan-200 shadow-[0_8px_25px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:border-cyan-200/40 group-hover:bg-cyan-300/20">
                  <Eye size={27} strokeWidth={1.7} />
                </div>

                <span className="text-xs font-bold tracking-[0.2em] text-white/35">
                  02
                </span>
              </div>

              <div className="relative mt-9">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                  Where we are going
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
                  Our Vision
                </h3>

                <p className="mt-4 text-sm leading-7 text-blue-100/80">
                  To become a trusted property management platform recognized
                  for its simplicity, reliability and ability to create a
                  better experience for everyone involved.
                </p>
              </div>

              <div className="relative mt-auto pt-8">
                <div className="h-px w-full bg-linear-to-r from-cyan-300/30 via-white/15 to-transparent" />

                <p className="mt-4 text-xs font-medium text-blue-200/80">
                  A better property experience
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-0.75 w-0 bg-linear-to-r from-cyan-400 to-sky-300 transition-all duration-500 group-hover:w-full" />
            </article>

            {/* Commitment card */}
            <article className="group relative flex min-h-92.5 flex-col overflow-hidden rounded-[26px] border border-white/15 bg-linear-to-br from-white/12 via-white/[0.07] to-white/[0.035] p-7 shadow-[0_18px_45px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-blue-200/35 hover:shadow-[0_25px_55px_rgba(0,0,0,0.2)] sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.625rem)] lg:col-span-1 lg:max-w-none sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-7 -top-7 text-white/4.5 transition-all duration-700 group-hover:rotate-6 group-hover:scale-105 group-hover:text-white/7.5"
              >
                <HeartHandshake size={190} strokeWidth={0.8} />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-white/[0.07]"
              />

              <div className="relative flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200/20 bg-blue-300/15 text-cyan-200 shadow-[0_8px_25px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:border-cyan-200/40 group-hover:bg-cyan-300/20">
                  <HeartHandshake size={27} strokeWidth={1.7} />
                </div>

                <span className="text-xs font-bold tracking-[0.2em] text-white/35">
                  03
                </span>
              </div>

              <div className="relative mt-9">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                  What you can expect
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
                  Our Commitment
                </h3>

                <p className="mt-4 text-sm leading-7 text-blue-100/80">
                  We are committed to building a dependable and user-friendly
                  platform that puts people first, supports better organization
                  and continues to improve with their needs.
                </p>
              </div>

              <div className="relative mt-auto pt-8">
                <div className="h-px w-full bg-linear-to-r from-blue-300/30 via-white/15 to-transparent" />

                <p className="mt-4 text-xs font-medium text-blue-200/80">
                  People at the center
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-0.75 w-0 bg-linear-to-r from-blue-400 to-cyan-300 transition-all duration-500 group-hover:w-full" />
            </article>
          </div>
        </div>
      </section>

      {/* What We Believe In */}
      <section className="relative mx-auto max-w-7xl overflow-hidden px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading
          badge="What we believe in"
          title={
            <>
              The standards we bring to{" "}
              <span className="bg-linear-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                every experience.
              </span>
            </>
          }
          description="Simplicity, trust, accountability and continuous improvement shape how we build PropertyMS and how we want people to experience it."
          Icon={Gem}
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, description, Icon, number, highlight }) => (
            <article
              key={title}
              className="group relative flex min-h-72.5 flex-col overflow-hidden rounded-3xl border border-[#DCE4EF] bg-linear-to-br from-white via-[#F8FAFD] to-[#EEF3F9] p-6 shadow-[0_8px_28px_rgba(15,35,70,0.045)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_20px_45px_rgba(15,45,90,0.11)] sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full border border-[#D9E3F0]/70"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-2 h-24 w-24 rounded-full border border-[#D9E3F0]/60"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-[90px] bg-linear-to-bl from-[#E8EEF7]/80 to-transparent"
              />

              <div className="relative flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102B50] text-white shadow-[0_8px_18px_rgba(16,43,80,0.18)] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-blue-700">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <span className="text-xs font-bold tracking-[0.2em] text-slate-300 transition-colors duration-300 group-hover:text-blue-600">
                  {number}
                </span>
              </div>

              <div className="relative mt-7">
                <h3 className="text-lg font-bold tracking-tight text-[#0B1B3A]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </div>

              <div className="relative mt-auto pt-6">
                <div className="flex items-center gap-2 border-t border-[#DFE6EF] pt-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />

                  <span className="text-xs font-semibold text-[#294B76]">
                    {highlight}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 rounded-full bg-linear-to-r from-[#102B50] to-blue-600 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>
      </section>

      {/* Platform Features */}
      <section className="relative overflow-hidden border-y border-blue-100/70 bg-white py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-sky-100/70 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            badge="Everything working together"
            title={
              <>
                One platform for the work <br /> behind
                <span className="bg-linear-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  &nbsp; every property.
                </span>
              </>
            }
            description="From property and unit records to tenant details, rent payments and reports, PropertyMS brings the essential parts of property management into one connected place."
            Icon={Layers3}
            align="left"
            containerClassName="max-w-4xl"
            titleClassName="text-3xl leading-[1.12] sm:text-4xl lg:text-5xl xl:text-5xl"
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {platformFeatures.map(({ title, description, image, Icon, number }) => (
              <article
                key={title}
                className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F9FBFF] transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-[0_20px_45px_rgba(37,99,235,0.10)]"
              >
                <div className="relative overflow-hidden bg-linear-to-br from-blue-50 to-sky-100">
                  <ImageFrame
                    src={image}
                    alt={title}
                    className="aspect-3/2 w-full"
                    imageClassName="object-cover p-0"
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-[10px] font-bold tracking-widest text-blue-600 shadow-sm">
                    {number}
                  </span>

                  <div className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/90 text-blue-600 shadow-md">
                    <Icon size={21} />
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-base font-bold leading-6 text-[#0B1B3A]">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-5 pb-12 pt-12 sm:px-8 sm:pb-16 lg:px-10">
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-[25px] bg-linear-to-r from-[#031A3D] via-[#06366D] to-[#0875E8] px-6 py-9 text-white shadow-[0_18px_45px_rgba(3,26,61,0.16)] sm:rounded-[30px] sm:px-9 sm:py-11 lg:flex-row lg:items-center lg:px-8 lg:py-10">
          <div className="pointer-events-none absolute -right-12 -top-28 h-72 w-72 rounded-full border border-blue-300/20" />
          <div className="pointer-events-none absolute -right-5 -top-20 h-64 w-64 rounded-full border border-blue-300/20" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-linear-to-l from-blue-500/10 to-transparent" />

          <div className="relative z-10 max-w-2xl">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Let’s make property management work better
            </h2>

            <p className="mt-2 text-sm leading-6 text-blue-100 sm:text-base">
              Join PropertyMS today and experience a smarter way to manage
              your properties.
            </p>
          </div>

          <a
            href="/features"
            className="group relative z-10 inline-flex shrink-0 items-center gap-3 rounded-full bg-linear-to-r from-blue-600 to-cyan-400 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore PropertyMS
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <div className="pointer-events-none absolute -bottom-12 -right-3 hidden h-40 w-40 items-center justify-center rounded-full border border-blue-300/20 text-blue-400/30 lg:flex">
            <Home size={105} strokeWidth={1.2} />
          </div>
        </div>
      </section>
    </main>
  );
}