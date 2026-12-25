import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  House,
  Users,
  CreditCard,
  Wrench,
  ShieldCheck,
  BrainCircuit,
  Cpu,
  Activity,
  Droplets,
  Thermometer,
  Zap,
  FileText,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Bell,
  Sparkles,
  Wallet,
  LockKeyhole,
  MessageSquare,
  Layers,
  BarChart3,
  ChevronRight,
  Database,
  Settings,
} from "lucide-react";

/* =====================================================
   SHARED COMPONENTS
===================================================== */

const Badge = ({ icon: Icon, children, dark = false }) => (
  <div
    className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 shadow-sm ${
      dark
        ? "border-blue-300/20 bg-white/[0.07] shadow-none"
        : "border-blue-100 bg-white shadow-blue-100/50"
    }`}
  >
    <span
      className={`flex h-7 w-7 items-center justify-center rounded-full ${
        dark
          ? "bg-blue-400/15 text-cyan-300"
          : "bg-blue-50 text-blue-600"
      }`}
    >
      <Icon size={15} strokeWidth={2} />
    </span>

    <span
      className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
        dark ? "text-blue-200" : "text-blue-700"
      }`}
    >
      {children}
    </span>
  </div>
);

const SectionBadge = ({ icon: Icon = Sparkles, children }) => (
  <span className="group inline-flex items-center gap-3 rounded-full border border-blue-100/90 bg-white/90 py-1.5 pl-1.5 pr-5 text-sm font-medium tracking-wide text-[#0B1B3A] shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-md hover:shadow-blue-900/10">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-md transition-transform duration-300 group-hover:rotate-3">
      <Icon size={21} strokeWidth={2.2} />
    </span>
    <span>{children}</span>
  </span>
);

const Heading = ({
  badge,
  icon,
  title,
  accent,
  description,
  align = "center",
  dark = false,
}) => (
  <div
    className={`max-w-3xl ${
      align === "center" ? "mx-auto text-center" : "text-left"
    }`}
  >
    <SectionBadge icon={icon}>
      {badge}
    </SectionBadge>

    <h2
      className={`mt-6 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[42px] ${
        dark ? "text-white" : "text-[#0B1B3A]"
      }`}
    >
      {title}{" "}
      {accent && (
        <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          {accent}
        </span>
      )}
    </h2>

    <p
      className={`mt-5 text-[15px] leading-8 sm:text-base ${
        dark ? "text-slate-400" : "text-slate-500"
      }`}
    >
      {description}
    </p>
  </div>
);

const IconTile = ({ icon: Icon, dark = false, size = 23 }) => (
  <div
    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
      dark
        ? "border border-white/10 bg-white/8 text-blue-300"
        : "border border-blue-100 bg-blue-50 text-blue-600"
    }`}
  >
    <Icon size={size} strokeWidth={1.8} />
  </div>
);

const FeatureLine = ({ icon: Icon, title, description, dark = false }) => (
  <div className="flex gap-4">
    <IconTile icon={Icon} dark={dark} />

    <div>
      <h3 className={`font-bold ${dark ? "text-white" : "text-[#0B1B3A]"}`}>
        {title}
      </h3>

      <p
        className={`mt-1.5 text-sm leading-7 ${
          dark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {description}
      </p>
    </div>
  </div>
);

const CheckLine = ({ children, dark = false }) => (
  <div className="flex items-start gap-3">
    <span
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
        dark ? "bg-cyan-400/15 text-cyan-300" : "bg-blue-50 text-blue-600"
      }`}
    >
      <Check size={12} strokeWidth={3} />
    </span>

    <span
      className={`text-sm leading-7 ${
        dark ? "text-slate-300" : "text-slate-600"
      }`}
    >
      {children}
    </span>
  </div>
);

/* =====================================================
   FEATURE IMAGE COMPONENT
===================================================== */

const FeatureImage = ({
  src,
  alt,
  className = "",
}) => (
  <div
    className={`relative min-h-75 w-full overflow-hidden rounded-[28px] border border-blue-100 bg-linear-to-br from-blue-50 via-white to-cyan-50 ${className}`}
  >
    <img
      src={src}
      alt={alt}
      className="absolute inset-0 h-full w-full object-cover"
    />
  </div>
);

/* =====================================================
   PROPERTYMS EXPERIENCE CARD
===================================================== */

const ExperienceCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="feature-card group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-7 shadow-[0_10px_30px_rgba(15,35,70,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_20px_45px_rgba(15,45,90,0.11)]">
      <div className="relative flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-100 bg-white/80 text-blue-600 shadow-sm transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
          <Icon size={22} strokeWidth={1.8} />
        </div>

        <span className="text-xs font-bold tracking-[0.16em] text-slate-300 transition-colors duration-300 group-hover:text-blue-600">
          {item.number}
        </span>
      </div>

      <div className="relative mt-7 h-px w-full bg-linear-to-r from-blue-100 via-slate-200 to-transparent transition-colors duration-300 group-hover:from-blue-300" />

      <h3 className="relative mt-6 text-lg font-bold text-[#0B1B3A] transition-colors group-hover:text-blue-700">
        {item.title}
      </h3>

      <p className="relative mt-3 grow text-sm leading-7 text-slate-600">
        {item.text}
      </p>

      <div className="relative mt-7 flex items-center gap-2 text-xs font-bold text-blue-600 transition-all duration-300 group-hover:gap-3">
        Learn more
        <ChevronRight size={15} />
      </div>
    </div>
  );
};

/* =====================================================
   DASHBOARD PREVIEW
===================================================== */

const DashboardPreview = () => {
  const dashboardItems = [
    { icon: Building2, label: "Properties", value: "Property records" },
    { icon: House, label: "Units", value: "Unit information" },
    { icon: Users, label: "Tenants", value: "Tenant records" },
    { icon: CreditCard, label: "Payments", value: "Payment records" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-140">
      <div className="absolute -inset-6 rounded-[40px] bg-blue-500/20 blur-[70px]" />

      <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0D2140] p-4 shadow-2xl shadow-black/30 sm:p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white">
              <Building2 size={21} />
            </div>

            <div>
              <p className="text-sm font-bold text-white">PropertyMS</p>
              <p className="text-[11px] text-slate-400">
                Management workspace
              </p>
            </div>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300">
            <Bell size={16} />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-white">Overview</p>
            <p className="mt-1 text-xs text-slate-400">
              Your property management at a glance
            </p>
          </div>

          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[10px] text-slate-300">
            Dashboard
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {dashboardItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-white/8 bg-white/4.5 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/25 hover:bg-white/8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    {item.label}
                  </span>
                  <Icon size={17} className="text-blue-300" />
                </div>

                <p className="mt-4 text-xs font-semibold text-white">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-3 rounded-2xl border border-blue-400/15 bg-linear-to-r from-blue-500/15 to-cyan-500/10 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
              <BrainCircuit size={20} />
            </div>

            <div>
              <p className="text-xs font-bold text-white">
                Intelligent Property Technology
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Exploring AI and IoT capabilities
              </p>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-[10px] text-slate-500">
          Illustrative dashboard design
        </p>
      </div>

      <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-xl shadow-blue-950/10 sm:flex">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Layers size={20} />
        </div>

        <div>
          <p className="text-xs font-bold text-[#0B1B3A]">
            One connected platform
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            Organized management
          </p>
        </div>
      </div>
    </div>
  );
};

/* =====================================================
   MAIN FEATURES PAGE
===================================================== */

const Features = () => {
  const overviewItems = [
    {
      number: "01",
      icon: Building2,
      title: "Property Management",
      text: "Organize properties and maintain essential property information.",
    },
    {
      number: "02",
      icon: Users,
      title: "Tenant Management",
      text: "Keep tenant records and tenancy details structured.",
    },
    {
      number: "03",
      icon: Wallet,
      title: "Payment Management",
      text: "Maintain payment records and monitor payment activity.",
    },
    {
      number: "04",
      icon: BrainCircuit,
      title: "Smart Technology",
      text: "Explore intelligent monitoring through AI and connected sensors.",
    },
  ];

  const smartItems = [
    {
      icon: Droplets,
      title: "Water Monitoring",
      text: "Sensor readings can help identify possible water leakage conditions.",
    },
    {
      icon: Thermometer,
      title: "Temperature Monitoring",
      text: "Monitor temperature readings and identify unusual conditions.",
    },
    {
      icon: Zap,
      title: "Electricity Monitoring",
      text: "Use relevant readings to identify unusual electricity patterns.",
    },
    {
      icon: BrainCircuit,
      title: "AI Property Analysis",
      text: "Analyze available data to support property health and risk assessment.",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#F8FBFF]">
      {/* HERO ANIMATION */}
      <style>
        {`
          @keyframes featuresHeroEnter {
            from {
              opacity: 0;
              transform: translateY(32px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .features-hero-enter {
            animation: featuresHeroEnter 850ms cubic-bezier(0.22, 1, 0.36, 1) both;
          }

          .features-hero-enter-delay {
            animation: featuresHeroEnter 950ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both;
          }

          /* Shared decorative background for plain feature cards */
          .feature-card::before {
            content: "";
            position: absolute;
            pointer-events: none;
            width: 145px;
            height: 145px;
            top: -42px;
            right: -42px;
            border-radius: 9999px;
            border: 1px solid rgba(147, 197, 253, 0.28);
            transition: transform 500ms ease, border-color 500ms ease;
          }

          .feature-card::after {
            content: "";
            position: absolute;
            pointer-events: none;
            width: 105px;
            height: 105px;
            top: -22px;
            right: -22px;
            border-radius: 9999px;
            border: 1px solid rgba(186, 230, 253, 0.32);
            transition: transform 500ms ease, border-color 500ms ease;
          }

          .feature-card:hover::before {
            transform: scale(1.12);
            border-color: rgba(96, 165, 250, 0.5);
          }

          .feature-card:hover::after {
            transform: scale(1.15);
            border-color: rgba(34, 211, 238, 0.35);
          }

          @media (prefers-reduced-motion: reduce) {
            .features-hero-enter,
            .features-hero-enter-delay {
              animation: none;
            }

            .feature-card::before,
            .feature-card::after {
              transition: none;
            }
          }
        `}
      </style>

      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-[#07172E]">
        <div className="absolute inset-0 opacity-[0.055]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
              backgroundSize: "70px 70px",
            }}
          />
        </div>

        <div className="absolute -left-40 top-10 h-112.5 w-112.5 rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-112.5 w-112.5 rounded-full bg-cyan-500/15 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 sm:px-10 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:py-24">
          <div className="features-hero-enter">
            <Badge icon={Sparkles} dark>
              Explore PropertyMS
            </Badge>

            <h1 className="mt-8 max-w-2xl text-[40px] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[62px]">
              Property Management,
              <span className="mt-2 block bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Reimagined.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              A smarter and more organized way to manage properties, tenants,
              payments, and maintenance — with a vision for intelligent
              property monitoring.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="/register"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-500"
              >
                Get Started
                <ArrowRight size={17} />
              </a>

              <a
                href="#core-features"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Discover Features
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <CheckCircle2 size={16} className="text-cyan-300" />
                Centralized management
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <CheckCircle2 size={16} className="text-cyan-300" />
                Intelligent technology
              </div>
            </div>
          </div>

          <div className="features-hero-enter-delay">
            <DashboardPreview />
          </div>
        </div>
      </section>

      {/* OVERVIEW */}

      <section id="core-features" className="px-6 py-24 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Heading
            badge="The PropertyMS Experience"
            icon={Layers}
            title="Everything Connected."
            accent="Everything Organized."
            description="From property records to tenant information and payment activities, PropertyMS brings essential management operations into one structured experience."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {overviewItems.map((item) => (
              <ExperienceCard key={item.number} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY MANAGEMENT */}

      <section className="bg-white px-6 py-24 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <Heading
              align="left"
              badge="Property & Unit Management"
              icon={Building2}
              title="Your Properties."
              accent="One Organized Space."
              description="Keep your property portfolio structured and accessible. PropertyMS helps landlords organize property details, manage individual units, and maintain visibility over occupancy."
            />

            <div className="mt-9 space-y-6">
              <FeatureLine
                icon={Building2}
                title="Centralized Property Records"
                description="Keep essential information about your properties organized in one place."
              />

              <FeatureLine
                icon={House}
                title="Individual Unit Management"
                description="Maintain unit details, rental information, and occupancy status."
              />

              <FeatureLine
                icon={Activity}
                title="Occupancy Visibility"
                description="Identify vacant and occupied units through organized unit records."
              />
            </div>

            <a
              href="/register"
              className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:gap-3"
            >
              Explore PropertyMS <ArrowRight size={17} />
            </a>
          </div>

          <div className="relative rounded-[30px] border border-blue-100 bg-[#F8FBFF] p-4 sm:p-6">
            <FeatureImage
              src="/images/portfolio.png"
              alt="Property portfolio showing managed residential buildings and property units"
              className="min-h-87.5"
            />

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="feature-card group relative isolate overflow-hidden rounded-2xl border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-4 shadow-[0_8px_24px_rgba(15,35,70,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_16px_32px_rgba(15,45,90,0.10)]">
                <Building2 size={20} className="relative text-blue-600 transition-transform duration-300 group-hover:scale-110" />
                <p className="relative mt-3 text-xs font-bold text-[#0B1B3A]">
                  Property Records
                </p>
                <p className="relative mt-1 text-[11px] text-slate-500">
                  Organized information
                </p>
              </div>

              <div className="feature-card group relative isolate overflow-hidden rounded-2xl border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-4 shadow-[0_8px_24px_rgba(15,35,70,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-[0_16px_32px_rgba(15,45,90,0.10)]">
                <House size={20} className="relative text-cyan-600 transition-transform duration-300 group-hover:scale-110" />
                <p className="relative mt-3 text-xs font-bold text-[#0B1B3A]">
                  Unit Overview
                </p>
                <p className="relative mt-1 text-[11px] text-slate-500">
                  Occupancy information
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TENANT MANAGEMENT */}

      <section className="px-6 py-24 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Heading
            badge="Tenant & Tenancy Management"
            icon={Users}
            title="Better Tenant Records."
            accent="Better Organization."
            description="Build a clearer picture of your tenant relationships. Maintain tenant profiles, organize tenancy details, and keep track of important lease information."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="feature-card group relative isolate overflow-hidden rounded-[25px] border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-7 shadow-[0_10px_30px_rgba(15,35,70,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_20px_40px_rgba(15,45,90,0.10)]">
                <div className="relative">
                  <IconTile icon={Users} />
                  <h3 className="mt-6 text-lg font-bold text-[#0B1B3A] transition-colors group-hover:text-blue-700">
                    Tenant Profiles
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Maintain important tenant information and keep records easy
                    to access.
                  </p>
                </div>
              </div>

              <div className="feature-card group relative isolate overflow-hidden rounded-[25px] border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-7 shadow-[0_10px_30px_rgba(15,35,70,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_20px_40px_rgba(15,45,90,0.10)]">
                <div className="relative">
                  <IconTile icon={FileText} />
                  <h3 className="mt-6 text-lg font-bold text-[#0B1B3A] transition-colors group-hover:text-blue-700">
                    Tenancy Records
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Organize lease dates, deposits, tenancy status, and related
                    details.
                  </p>
                </div>
              </div>

              <div className="feature-card group relative isolate overflow-hidden rounded-[25px] border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-7 shadow-[0_10px_30px_rgba(15,35,70,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_20px_40px_rgba(15,45,90,0.10)] sm:col-span-2">
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                  <IconTile icon={CalendarDays} />

                  <div>
                    <h3 className="text-lg font-bold text-[#0B1B3A] transition-colors group-hover:text-blue-700">
                      Lease & Occupancy Tracking
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      Keep tenancy periods connected to the relevant units
                      and maintain a clearer view of property occupancy.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <FeatureImage
              src="/images/portfolio2.png"
              alt="Tenant management interface showing tenant profiles and tenancy information"
              className="min-h-105"
            />
          </div>
        </div>
      </section>

      {/* PAYMENT MANAGEMENT */}

      <section className="bg-white px-6 py-24 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <FeatureImage
              src="/images/portfolio3.png"
              alt="Property payment management interface showing payment records and financial activity"
              className="min-h-105"
            />

            <div>
              <Heading
                align="left"
                badge="Payment & Financial Records"
                icon={CreditCard}
                title="A Clearer View of"
                accent="Property Payments."
                description="Keep financial activities connected to your tenancy records. PropertyMS provides a structured foundation for recording payments and monitoring payment information."
              />

              <div className="mt-9 space-y-6">
                <FeatureLine
                  icon={Wallet}
                  title="Payment Records"
                  description="Record payments and associate them with the relevant tenancy."
                />

                <FeatureLine
                  icon={CalendarDays}
                  title="Due Date Information"
                  description="Keep payment dates and due date information organized."
                />

                <FeatureLine
                  icon={BarChart3}
                  title="Financial Insights"
                  description="Build a foundation for reviewing property income and payment activity."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAINTENANCE */}

      <section className="px-6 py-24 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Heading
            badge="Maintenance & Property Care"
            icon={Wrench}
            title="Property Care Should Be"
            accent="Easier to Manage."
            description="Maintenance is an important part of protecting property value. PropertyMS is designed to support a more organized approach to property issues, tenant complaints, and maintenance activities."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
            <div className="relative isolate overflow-hidden rounded-[28px] border border-blue-200/15 bg-linear-to-br from-[#102B50] via-[#0B1B3A] to-[#07172E] p-8 shadow-[0_18px_45px_rgba(11,27,58,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(11,27,58,0.22)] sm:p-10">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-blue-200/10" />
              <div className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 rounded-full border border-cyan-200/10" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-40 w-40 bg-linear-to-tl from-blue-500/10 to-transparent" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200/15 bg-blue-400/10 text-blue-300">
                  <Wrench size={27} />
                </div>

                <h3 className="mt-7 text-2xl font-extrabold text-white">
                  A More Structured Maintenance Process
                </h3>

                <p className="mt-4 text-sm leading-8 text-slate-300">
                  Keep property-related issues visible and make it easier to
                  organize the information needed to manage maintenance work.
                </p>

                <div className="mt-8 space-y-4">
                  <CheckLine dark>Record maintenance issues</CheckLine>
                  <CheckLine dark>Organize tenant complaints</CheckLine>
                  <CheckLine dark>Maintain maintenance history</CheckLine>
                </div>

                <div className="mt-10 border-t border-white/10 pt-6">
                  <span className="text-xs font-semibold text-blue-300">
                    PROPERTY CARE
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="feature-card group relative isolate overflow-hidden rounded-[25px] border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-7 shadow-[0_10px_30px_rgba(15,35,70,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_20px_40px_rgba(15,45,90,0.10)]">
                <div className="relative">
                  <IconTile icon={MessageSquare} />
                  <h3 className="mt-6 font-bold text-[#0B1B3A] transition-colors group-hover:text-blue-700">
                    Tenant Complaints
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Create a structured way to capture and organize
                    property-related complaints.
                  </p>
                </div>
              </div>

              <div className="feature-card group relative isolate overflow-hidden rounded-[25px] border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-7 shadow-[0_10px_30px_rgba(15,35,70,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_20px_40px_rgba(15,45,90,0.10)]">
                <div className="relative">
                  <IconTile icon={FileText} />
                  <h3 className="mt-6 font-bold text-[#0B1B3A] transition-colors group-hover:text-blue-700">
                    Maintenance Requests
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Keep maintenance requests and their relevant information
                    organized.
                  </p>
                </div>
              </div>

              <div className="feature-card group relative isolate overflow-hidden rounded-[25px] border border-[#DCE7F5] bg-linear-to-br from-white via-[#F7FAFF] to-[#EAF2FC] p-7 shadow-[0_10px_30px_rgba(15,35,70,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_20px_40px_rgba(15,45,90,0.10)] sm:col-span-2">
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                  <IconTile icon={Clock3} />

                  <div>
                    <h3 className="font-bold text-[#0B1B3A] transition-colors group-hover:text-blue-700">
                      Maintenance History
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Maintain records of previous property issues and
                      maintenance activities for better future decisions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI & IOT */}

      <section className="relative overflow-hidden bg-[#061426] px-6 py-24 sm:px-10 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(37,99,235,0.16),transparent_42%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.12),transparent_40%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "58px 58px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <Heading
            dark
            badge="AI & Internet of Things"
            icon={BrainCircuit}
            title="Beyond Traditional"
            accent="Property Management."
            description="The intelligent vision of PropertyMS combines connected sensors and AI-powered analysis to help assess property conditions, identify possible risks, and support preventive maintenance."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {/* SMART TECHNOLOGY CARDS */}

            <div className="grid gap-4 sm:grid-cols-2">
              {smartItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group relative isolate flex h-full flex-col overflow-hidden rounded-[22px] border border-cyan-200/15 bg-linear-to-br from-[#173653] via-[#102B47] to-[#0B2039] p-6 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-xl hover:shadow-cyan-950/20"
                  >
                    <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-cyan-200/10 transition-transform duration-500 group-hover:scale-110" />
                    <div className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 rounded-full border border-blue-200/10" />

                    <div className="relative flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-[15px] border border-cyan-300/20 bg-cyan-300/10 text-cyan-300 transition-all duration-300 group-hover:border-cyan-300/40 group-hover:bg-cyan-300/20">
                        <Icon size={22} strokeWidth={1.8} />
                      </div>

                      <span className="text-[10px] font-bold tracking-[0.16em] text-slate-500">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="relative mt-6 h-px w-full bg-linear-to-r from-cyan-200/20 via-white/10 to-transparent" />

                    <h3 className="relative mt-5 text-xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="relative mt-3 grow text-base leading-7 text-slate-300">
                      {item.text}
                    </p>

                    <div className="relative mt-6 text-sm font-semibold text-cyan-300/80 transition-colors duration-300 group-hover:text-cyan-200">
                      Smart monitoring
                    </div>
                  </div>
                );
              })}
            </div>

            {/* AI INSIGHTS FEATURE CARD */}

            <div className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[26px] border border-cyan-300/20 bg-linear-to-br from-[#173653] via-[#102640] to-[#0B2039] p-7 shadow-2xl shadow-black/20 sm:p-9">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-cyan-200/8 bg-cyan-400/5 blur-[2px]" />
              <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full border border-blue-300/8 bg-blue-500/6" />

              <div className="relative">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
                    <BrainCircuit size={27} strokeWidth={1.7} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                      AI PROPERTY INSIGHTS
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Smarter property decisions
                    </p>
                  </div>
                </div>

                <h3 className="mt-8 max-w-md text-3xl font-extrabold leading-[1.2] tracking-tight text-white">
                  Smarter Insights.
                  <span className="block text-cyan-300">
                    Better Property Care.
                  </span>
                </h3>

                <p className="mt-5 max-w-lg text-base leading-8 text-slate-300">
                  AI can analyze property data and sensor readings to help
                  identify risks and support preventive maintenance.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <div className="group relative isolate overflow-hidden rounded-xl border border-cyan-200/15 bg-linear-to-br from-[#1A3B58] to-[#102A45] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-lg hover:shadow-cyan-950/20">
                    <div className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full border border-cyan-200/10" />
                    <Activity size={19} className="relative text-cyan-300" />
                    <p className="relative mt-3 text-sm font-bold text-white">
                      Property Monitoring
                    </p>
                    <p className="relative mt-1 text-sm leading-6 text-slate-400">
                      Review sensor readings.
                    </p>
                  </div>

                  <div className="group relative isolate overflow-hidden rounded-xl border border-cyan-200/15 bg-linear-to-br from-[#1A3B58] to-[#102A45] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-lg hover:shadow-cyan-950/20">
                    <div className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full border border-cyan-200/10" />
                    <ShieldCheck size={19} className="relative text-cyan-300" />
                    <p className="relative mt-3 text-sm font-bold text-white">
                      Risk Awareness
                    </p>
                    <p className="relative mt-1 text-sm leading-6 text-slate-400">
                      Spot conditions needing attention.
                    </p>
                  </div>
                </div>
              </div>

              {/* FULL-WIDTH CONNECTED TECHNOLOGY CARD */}

              <div className="relative mt-7 w-full overflow-hidden rounded-2xl border border-cyan-300/20 bg-linear-to-br from-[#123653] via-[#0B2943] to-[#102D49] p-5 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 sm:p-6">
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-cyan-200/10" />

                <div className="relative flex items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-bold text-white">
                      Connected Technology
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      From sensors to insights
                    </p>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                    <Activity size={19} />
                  </span>
                </div>

                <div className="relative mt-5 flex items-center gap-3">
                  {[
                    { icon: Cpu, label: "Sensors" },
                    { icon: Database, label: "Data" },
                    { icon: BrainCircuit, label: "AI Analysis" },
                  ].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <React.Fragment key={item.label}>
                        <div className="flex min-w-0 flex-1 flex-col items-center gap-2 rounded-xl border border-cyan-100/10 bg-white/6 px-3 py-4 transition-colors duration-300 hover:border-cyan-300/30 hover:bg-white/10">
                          <Icon size={20} className="text-cyan-300" />
                          <span className="text-xs font-semibold text-slate-200 sm:text-sm">
                            {item.label}
                          </span>
                        </div>

                        {index !== 2 && (
                          <ArrowRight
                            size={16}
                            className="shrink-0 text-cyan-300/60"
                          />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECURITY */}

      <section className="bg-white px-6 py-24 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <Heading
              align="left"
              badge="Security & Access"
              icon={ShieldCheck}
              title="Designed With"
              accent="Trust in Mind."
              description="Property management involves important tenant, property, and financial information. Secure authentication and controlled access are important foundations of a reliable management experience."
            />

            <div className="mt-9 space-y-6">
              <FeatureLine
                icon={LockKeyhole}
                title="User Authentication"
                description="Authentication helps ensure that users access their accounts securely."
              />

              <FeatureLine
                icon={ShieldCheck}
                title="Role-Based Access"
                description="Landlords and tenants can have access to the relevant areas of the platform."
              />

              <FeatureLine
                icon={Settings}
                title="Organized Access Control"
                description="Keep user access and management responsibilities structured."
              />
            </div>
          </div>

          {/* IMAGE-READY SECURITY CARD */}

          <div className="group relative min-h-105 overflow-hidden rounded-[30px] border border-blue-100 bg-[#0B1B3A] shadow-xl shadow-blue-950/10 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-950/15">
            <img
              src="/images/security.png"
              alt="PropertyMS security and access protection"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#07172E]/95 via-[#07172E]/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-cyan-300 backdrop-blur-md">
                <ShieldCheck size={25} strokeWidth={1.7} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                PropertyMS Security
              </span>

              <h3 className="mt-3 max-w-md text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                Your Property Data. Protected.
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-slate-200">
                Secure authentication and controlled access help protect
                important property and tenant information.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                  Authentication
                </span>

                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                  Access Control
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA - COMPACT HORIZONTAL DESIGN */}

      <section className="px-6 pb-20 sm:px-10 lg:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[26px] border border-blue-900/10 bg-[#0B1B3A] px-7 py-8 shadow-xl shadow-blue-950/8 sm:px-10 sm:py-9 lg:px-14">
          <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-blue-500/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-28 right-10 h-64 w-64 rounded-full bg-cyan-400/15 blur-[90px]" />

          <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <Badge icon={Sparkles} dark>
                Start With PropertyMS
              </Badge>

              <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                Make Property Management{" "}
                <span className="bg-linear-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                  More Organized.
                </span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
                Bring your property management activities together and take
                the next step towards a more connected management experience.
              </p>
            </div>

            <div className="relative shrink-0">
              <a
                href="/register"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#0B1B3A] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-2xl"
              >
                Create Your Account
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Features;