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
    image: "/images/card_image_1.png",
    Icon: Building2,
    number: "01",
  },
  {
    title: "Tenant & Tenancy Management",
    description:
      "Keep tenant information, tenancy records and lease details organized.",
    image: "/images/platform-tenant.jpg",
    Icon: Users,
    number: "02",
  },
  {
    title: "Payment Tracking",
    description:
      "Keep track of rent payments, payment records and outstanding balances.",
    image: "/images/platform-payment.jpg",
    Icon: CreditCard,
    number: "03",
  },
  {
    title: "Reports & Analytics",
    description:
      "Understand your property operations with useful information and reports.",
    image: "/images/platform-reports.jpg",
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

        @media (prefers-reduced-motion: reduce) {
          .story-image-motion {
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
      <section className="relative isolate overflow-hidden border-b border-[#D8C5A4]/20 bg-linear-to-br from-[#031735] via-[#08294F] to-[#0B477D]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-130 w-130 rounded-full bg-[#D8C5A4]/15 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-130 w-130 rounded-full bg-blue-500/25 blur-[120px]" />
        <div className="pointer-events-none absolute right-[25%] top-[20%] h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
            maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] -translate-y-12 overflow-hidden lg:block"
        >
          <div className="absolute right-[12%] top-[18%] h-97.5 w-97.5 rounded-full bg-cyan-300/[0.07] blur-[70px]" />

          <div className="absolute right-[8%] top-[12%] h-110 w-110 rounded-full border border-white/8" />
          <div className="absolute right-[13%] top-[17%] h-85 w-85 rounded-full border border-[#D8C5A4]/12" />
          <div className="absolute right-[18%] top-[22%] h-60 w-60 rounded-full border border-white/8" />

          <div className="absolute right-[23%] top-[27%] flex h-48 w-48 items-center justify-center rounded-[42px] border border-white/15 bg-white/[0.07] text-[#D8C5A4] shadow-[0_20px_70px_rgba(0,0,0,0.15)] backdrop-blur-md">
            <Building2 size={112} strokeWidth={1.1} />
          </div>

          <div className="absolute right-[8%] top-[17%] flex h-19 w-19 items-center justify-center rounded-2xl border border-white/15 bg-white/9 text-cyan-200 shadow-lg backdrop-blur-md">
            <Users size={34} strokeWidth={1.4} />
          </div>

          <div className="absolute bottom-[25%] right-[9%] flex h-19 w-19 items-center justify-center rounded-2xl border border-[#D8C5A4]/20 bg-[#D8C5A4]/10 text-[#E6D3AF] shadow-lg backdrop-blur-md">
            <CreditCard size={34} strokeWidth={1.4} />
          </div>

          <div className="absolute bottom-[18%] right-[40%] flex h-19 w-19 items-center justify-center rounded-2xl border border-cyan-200/15 bg-cyan-300/8 text-cyan-200 shadow-lg backdrop-blur-md">
            <BarChart3 size={34} strokeWidth={1.4} />
          </div>

          <div className="absolute right-[42%] top-[12%] flex h-15.5 w-15.5 items-center justify-center rounded-xl border border-white/10 bg-white/6 text-white/60 backdrop-blur-md">
            <House size={29} strokeWidth={1.3} />
          </div>

          <div className="absolute right-[28%] top-[19%] h-2 w-2 rounded-full bg-cyan-200/60" />
          <div className="absolute bottom-[34%] right-[29%] h-3 w-3 rounded-full bg-[#D8C5A4]/60" />
          <div className="absolute right-[17%] top-[48%] h-2 w-2 rounded-full bg-white/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-4 pt-8 sm:px-8 sm:pb-6 sm:pt-10 lg:px-12 lg:pb-8 lg:pt-12">
          <div className="max-w-3xl animate-[heroFloatUp_1s_ease-out_both]">
            <h1 className="mt-0 text-4xl font-extrabold leading-[1.12] tracking-tighter text-white sm:text-5xl lg:text-6xl">
              Making property management
              <span className="block bg-linear-to-r from-[#D8C5A4] via-sky-300 to-cyan-300 bg-clip-text text-transparent">
                clearer and more connected.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-50/85 sm:text-lg">
              PropertyMS brings the essential parts of property management
              into one organized platform. We are building a simpler way
              for landlords, property managers and tenants to manage
              properties, units, tenancies and payments.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 animate-[heroFloatUp_1s_ease-out_both] sm:grid-cols-[1.35fr_0.65fr] sm:items-stretch">
            <div className="group relative min-h-60 overflow-hidden rounded-[28px] border border-blue-100 bg-linear-to-br from-blue-50 via-white to-sky-100 sm:min-h-80">
              <img
                src="/images/About_hero_img1.png"
                alt="Modern property managed through PropertyMS"
                loading="lazy"
                className="h-full min-h-60 w-full rounded-[28px] object-cover transition-transform duration-700 group-hover:scale-105 sm:min-h-80"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="flex min-h-55 flex-col justify-between rounded-[28px] bg-[#071D40] p-7 text-white sm:min-h-80 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                <HeartHandshake size={26} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                  Our approach
                </p>

                <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                  Better organization for everyone involved.
                </h2>

                <p className="mt-3 text-sm leading-7 text-blue-100/80">
                  Bringing property information and everyday management
                  activities together in one connected place.
                </p>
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
                  className="group rounded-2xl border border-slate-100 bg-[#F8FBFF] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-[0_15px_35px_rgba(37,99,235,0.08)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#0B1B3A]">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {/* Mission card */}
            <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-blue-300/40 hover:bg-white/11 hover:shadow-[0_22px_45px_rgba(0,0,0,0.18)] sm:p-7">
              <div className="absolute right-5 top-5 text-xs font-bold tracking-[0.18em] text-white/25 transition-colors duration-300 group-hover:text-cyan-200/70">
                01
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-400/15 text-cyan-300 transition-all duration-300 group-hover:scale-110 group-hover:border-cyan-200/40 group-hover:bg-cyan-300 group-hover:text-[#071D40]">
                <Target size={24} strokeWidth={1.8} />
              </div>

              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                What we do
              </p>

              <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                Our Mission
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-blue-100/80">
                To simplify property management through accessible and
                innovative technology, helping landlords, tenants and
                property teams manage their responsibilities more
                efficiently.
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-xs font-medium text-blue-200/70">
                  Simpler everyday management
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-cyan-200 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-cyan-300 group-hover:text-[#071D40]">
                  <ArrowUpRight size={17} />
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-0.75 w-0 bg-linear-to-r from-blue-400 to-cyan-300 transition-all duration-500 group-hover:w-full" />
            </article>

            {/* Vision card */}
            <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-cyan-300/40 hover:bg-white/11 hover:shadow-[0_22px_45px_rgba(0,0,0,0.18)] sm:p-7">
              <div className="absolute right-5 top-5 text-xs font-bold tracking-[0.18em] text-white/25 transition-colors duration-300 group-hover:text-cyan-200/70">
                02
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/15 text-cyan-300 transition-all duration-300 group-hover:scale-110 group-hover:border-cyan-200/40 group-hover:bg-cyan-300 group-hover:text-[#071D40]">
                <Eye size={24} strokeWidth={1.8} />
              </div>

              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                Where we are going
              </p>

              <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                Our Vision
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-blue-100/80">
                To become a trusted property management platform recognized
                for its simplicity, reliability and ability to create a
                better experience for everyone involved.
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-xs font-medium text-blue-200/70">
                  A better property experience
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-cyan-200 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-cyan-300 group-hover:text-[#071D40]">
                  <ArrowUpRight size={17} />
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-0.75 w-0 bg-linear-to-r from-cyan-400 to-sky-300 transition-all duration-500 group-hover:w-full" />
            </article>

            {/* Commitment card */}
            <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-blue-300/40 hover:bg-white/11 hover:shadow-[0_22px_45px_rgba(0,0,0,0.18)] sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.5rem)] lg:col-span-1 lg:max-w-none sm:p-7">
              <div className="absolute right-5 top-5 text-xs font-bold tracking-[0.18em] text-white/25 transition-colors duration-300 group-hover:text-cyan-200/70">
                03
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-400/15 text-cyan-300 transition-all duration-300 group-hover:scale-110 group-hover:border-cyan-200/40 group-hover:bg-cyan-300 group-hover:text-[#071D40]">
                <HeartHandshake size={24} strokeWidth={1.8} />
              </div>

              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                What you can expect
              </p>

              <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                Our Commitment
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-blue-100/80">
                We are committed to building a dependable and user-friendly
                platform that puts people first, supports better organization
                and continues to improve with their needs.
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-xs font-medium text-blue-200/70">
                  People at the center
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-cyan-200 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-cyan-300 group-hover:text-[#071D40]">
                  <ArrowUpRight size={17} />
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-0.75 w-0 bg-linear-to-r from-blue-400 to-cyan-300 transition-all duration-500 group-hover:w-full" />
            </article>
          </div>
        </div>
      </section>

      {/* What We Believe In */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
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
              className="group relative flex min-h-72.5 flex-col overflow-hidden rounded-[26px] border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(15,64,130,0.035)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_22px_50px_rgba(37,99,235,0.10)] sm:p-7"
            >
              {/* Soft background decoration */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-50 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-linear-to-br from-blue-50 to-sky-100 text-blue-600 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                <span className="text-xs font-bold tracking-[0.18em] text-slate-300 transition-colors duration-300 group-hover:text-blue-500">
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
                <div className="flex items-center gap-2 border-t border-slate-100 pt-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  <span className="text-xs font-semibold text-blue-700">
                    {highlight}
                  </span>
                </div>
              </div>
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
                One platform for the work  <br /> behind 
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
                    className="aspect-[1.35/0.95] w-full"
                    imageClassName="object-contain p-4"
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