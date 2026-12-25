import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  House,
  Layers3,
  LayoutDashboard,
  MapPin,
  ShieldCheck,
  Users,
  Wallet,
  Plus,
  CalendarDays,
  TrendingUp,
  Sparkles,
} from "lucide-react";

/* =================================
   SCROLL REVEAL
================================= */

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("properties-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`properties-reveal ${className}`}
      style={{ "--delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* =================================
   SECTION LABEL
================================= */

function SectionLabel({ children, icon: Icon = Sparkles }) {
  return (
    <span className="group inline-flex items-center gap-3 rounded-full border border-blue-100/90 bg-white/90 py-1.5 pl-1.5 pr-5 text-sm font-medium tracking-wide text-[#0B1B3A] shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-md hover:shadow-blue-900/10">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-md transition-transform duration-300 group-hover:rotate-3">
        <Icon size={21} strokeWidth={2.2} />
      </span>
      <span>{children}</span>
    </span>
  );
}

/* =================================
   HERO DASHBOARD PREVIEW
================================= */

function DashboardPreview() {
  const stats = [
    { label: "Properties", value: "08", icon: Building2 },
    { label: "Total units", value: "42", icon: Layers3 },
    { label: "Occupied", value: "32", icon: Users },
    { label: "Vacant", value: "10", icon: House },
  ];

  const recentProperties = [
    {
      name: "Sunrise Apartments",
      location: "Ashaiman, Greater Accra",
      occupied: "8 of 12 units",
      percentage: "67%",
      width: "67%",
    },
    {
      name: "Prime Business Centre",
      location: "Tema, Greater Accra",
      occupied: "6 of 8 units",
      percentage: "75%",
      width: "75%",
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <div className="absolute -right-12 top-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-[90px]" />

      <div className="relative overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-br from-[#EAF3FC] via-white to-[#DCEBFA] shadow-[0_35px_100px_-30px_rgba(0,0,0,0.45)] sm:rounded-3xl">
        {/* Dashboard top header */}
        <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#071B3B] via-[#0B2E59] to-[#10518A] px-4 py-4 text-white sm:px-6 sm:py-5">
          <div className="pointer-events-none absolute -right-10 -top-20 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan-200 shadow-inner">
                <Building2 size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-extrabold tracking-wide text-white">
                  PropertyMS
                </p>
                <p className="mt-0.5 text-[10px] text-blue-100/75">
                  Management dashboard
                </p>
              </div>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan-100">
              <LayoutDashboard size={16} />
            </div>
          </div>
        </div>

        {/* Responsive dashboard layout */}
        <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr]">
          <aside className="hidden border-r border-[#DCE7F5] bg-gradient-to-b from-[#EAF2FC] to-[#F4F8FD] p-4 sm:block">
            <p className="mb-4 px-2 text-[9px] font-bold uppercase tracking-widest text-slate-400">
              Workspace
            </p>

            {[
              { icon: LayoutDashboard, name: "Overview", active: true },
              { icon: Building2, name: "Properties" },
              { icon: Users, name: "Tenants" },
              { icon: Wallet, name: "Payments" },
              { icon: ClipboardList, name: "Reports" },
            ].map((item) => (
              <div
                key={item.name}
                className={`mb-1 flex items-center gap-2 rounded-lg px-2 py-2.5 text-[10px] font-semibold ${
                  item.active
                    ? "bg-[#0B1B3A] text-white shadow-md shadow-blue-950/10"
                    : "text-slate-500 hover:bg-white/70"
                }`}
              >
                <item.icon size={14} />
                {item.name}
              </div>
            ))}

            <div className="mt-8 rounded-xl border border-blue-100 bg-white/80 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <ShieldCheck size={16} />
              </div>
              <p className="mt-3 text-[10px] font-extrabold text-[#0B1B3A]">
                Organized workspace
              </p>
              <p className="mt-1 text-[9px] leading-4 text-slate-400">
                Your records, together.
              </p>
            </div>
          </aside>

          <div className="min-w-0 bg-gradient-to-br from-[#F3F7FD] via-[#F8FBFF] to-[#EAF3FC] p-4 sm:p-5">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-[#0B1B3A] sm:text-base">
                  Dashboard overview
                </h3>
                <p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-xs">
                  Your property management at a glance.
                </p>
              </div>

              <div className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#0B1B3A] px-3 py-2 text-[9px] font-bold text-white shadow-md shadow-blue-950/10 sm:flex">
                <Plus size={12} />
                Add property
              </div>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-2.5">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`rounded-xl border p-3.5 shadow-sm sm:p-3 ${
                    index === 0
                      ? "border-blue-100 bg-gradient-to-br from-white to-blue-50"
                      : index === 1
                        ? "border-cyan-100 bg-gradient-to-br from-white to-cyan-50"
                        : index === 2
                          ? "border-emerald-100 bg-gradient-to-br from-white to-emerald-50"
                          : "border-indigo-100 bg-gradient-to-br from-white to-indigo-50"
                  }`}
                >
                  <div
                    className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl sm:h-8 sm:w-8 ${
                      index === 0
                        ? "bg-blue-100 text-blue-700"
                        : index === 1
                          ? "bg-cyan-100 text-cyan-700"
                          : index === 2
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-indigo-100 text-indigo-700"
                    }`}
                  >
                    <stat.icon size={16} />
                  </div>

                  <p className="text-2xl font-extrabold leading-none text-[#0B1B3A] sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold text-slate-500 sm:text-[10px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Recent properties */}
            <div className="mt-4 rounded-xl border border-[#DCE7F5] bg-white/90 p-4 shadow-sm sm:p-3.5">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold text-[#0B1B3A]">
                    Recent properties
                  </p>
                  <p className="mt-1 text-[9px] text-slate-400">
                    Property occupancy overview
                  </p>
                </div>
                <span className="shrink-0 text-[9px] font-bold text-blue-700">
                  View all
                </span>
              </div>

              <div className="space-y-4 sm:space-y-4">
                {recentProperties.map((property) => (
                  <div key={property.name} className="flex gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-700 sm:h-10 sm:w-10">
                      <Building2 size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="min-w-0 truncate text-[11px] font-bold text-slate-700 sm:text-[10px]">
                          {property.name}
                        </p>
                        <span className="shrink-0 rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-extrabold text-blue-700">
                          {property.percentage}
                        </span>
                      </div>

                      <p className="mt-1 text-[10px] text-slate-400 sm:text-[9px]">
                        {property.location}
                      </p>

                      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-100 sm:h-1.5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-700 to-cyan-400"
                          style={{ width: property.width }}
                        />
                      </div>

                      <p className="mt-1.5 text-[10px] font-medium text-slate-400 sm:text-[9px]">
                        {property.occupied}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile add property action */}
            <div className="mt-4 sm:hidden">
              <div className="flex items-center justify-center gap-2 rounded-xl bg-[#0B1B3A] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-blue-950/15">
                <Plus size={15} />
                Add property
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-7 -left-4 hidden items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-xl sm:flex">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={21} />
        </div>
        <div>
          <p className="text-xs font-extrabold text-[#0B1B3A]">
            Everything organized
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            One connected workspace
          </p>
        </div>
      </div>
    </div>
  );
}

/* =================================
   FEATURE VISUAL
================================= */

function FeatureVisual({ type }) {
  const visualData = {
    property: {
      title: "Property information",
      subtitle: "Property overview",
      icon: Building2,
      fields: [
        ["Property name", "Sunrise Apartments"],
        ["Property type", "Residential"],
        ["Location", "Ashaiman, Greater Accra"],
      ],
      footer: "Property records organized",
    },
    units: {
      title: "Unit overview",
      subtitle: "Sunrise Apartments",
      icon: Layers3,
      fields: [
        ["Total units", "12"],
        ["Occupied", "08"],
        ["Vacant", "04"],
        ["Bedrooms", "24"],
      ],
      footer: "Unit information organized",
    },
    tenants: {
      title: "Tenant records",
      subtitle: "Tenant information overview",
      icon: Users,
      fields: [
        ["Alex Kofi", "Unit A01"],
        ["Emma Mensah", "Unit A02"],
        ["Daniel Owusu", "Unit B01"],
      ],
      footer: "Connected tenancy records",
    },
    payments: {
      title: "Payment overview",
      subtitle: "Rental payment records",
      icon: Wallet,
      fields: [
        ["Payment record", "Recorded"],
        ["Payment date", "15 Dec 2026"],
        ["Payment method", "Mobile Money"],
      ],
      footer: "Payment information organized",
    },
  };

  const data = visualData[type];
  const Icon = data.icon;

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <Icon size={18} />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#0B1B3A]">
                {data.title}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {data.subtitle}
              </p>
            </div>
          </div>
          <CheckCircle2 size={18} className="text-emerald-500" />
        </div>

        <div className="p-4">
          {type === "property" && (
            <>
              <div className="mb-4 rounded-lg bg-gradient-to-r from-[#EAF3FC] to-[#DCEBFA] p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  Property profile
                </p>
                <p className="mt-2 text-lg font-extrabold text-[#0B1B3A]">
                  Sunrise Apartments
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Residential property
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {data.fields.map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg bg-[#F6F8FC] p-3"
                  >
                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      {label}
                    </p>
                    <p className="mt-1.5 text-sm font-bold text-[#0B1B3A]">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {type === "units" && (
            <>
              <div className="grid grid-cols-2 gap-2">
                {data.fields.map(([label, value], index) => (
                  <div
                    key={label}
                    className="rounded-lg border border-slate-100 p-3"
                  >
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="mt-1.5 text-xl font-extrabold text-[#0B1B3A]">
                      {value}
                    </p>
                    <div className="mt-2 h-1 rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${
                          index === 2
                            ? "w-1/3 bg-amber-400"
                            : "w-3/4 bg-blue-600"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-lg bg-[#F6F8FC] p-3">
                <div className="flex justify-between text-xs font-bold text-[#0B1B3A]">
                  <span>Unit organization</span>
                  <span>12 units</span>
                </div>
                <div className="mt-3 flex gap-1">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <div
                      key={index}
                      className={`h-6 flex-1 rounded-sm ${
                        index < 8 ? "bg-blue-600" : "bg-slate-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {type === "tenants" && (
            <div className="space-y-2">
              {data.fields.map(([name, unit], index) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-lg border border-slate-100 p-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-xs font-extrabold text-blue-700">
                    {["AK", "EM", "DO"][index]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#0B1B3A]">
                      {name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{unit}</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                    Active
                  </span>
                </div>
              ))}
            </div>
          )}

          {type === "payments" && (
            <>
              <div className="rounded-lg bg-[#0B1B3A] p-4 text-white">
                <p className="text-xs text-blue-100">
                  Example payment record
                </p>
                <p className="mt-2 text-2xl font-extrabold">
                  GHS 4,500.00
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-emerald-300">
                  <CheckCircle2 size={15} />
                  Payment information recorded
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {data.fields.map(([label, value], index) => {
                  const icons = [CheckCircle2, CalendarDays, CircleDollarSign];
                  const RowIcon = icons[index];

                  return (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2 last:border-0"
                    >
                      <div className="flex items-center gap-2">
                        <RowIcon size={15} className="text-blue-600" />
                        <span className="text-xs text-slate-500">
                          {label}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#0B1B3A]">
                        {value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#F4F7FC] p-3">
            <ShieldCheck size={17} className="text-blue-700" />
            <p className="text-xs font-bold text-[#0B1B3A]">
              {data.footer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =================================
   PROPERTY DATA
================================= */

const properties = [
  {
    name: "Sunrise Apartments",
    location: "Ashaiman, Greater Accra",
    type: "Residential",
    units: "12 Units",
    image: "/images/sunrise-aprt.png",
    description:
      "A residential property with organized unit details and occupancy information.",
  },
  {
    name: "Prime Business Centre",
    location: "Tema, Greater Accra",
    type: "Commercial",
    units: "8 Units",
    image: "/images/business_prime.png",
    description:
      "A commercial property with structured spaces and tenancy records.",
  },
  {
    name: "The Heights Residence",
    location: "East Legon, Greater Accra",
    type: "Residential",
    units: "16 Units",
    image: "/images/residence_height.png",
    description:
      "A multi-unit residence presented through a clear property record.",
  },
];

/* =================================
   PROPERTY IMAGE
================================= */

function PropertyImage({ image, name }) {
  return (
    <div className="group relative h-full min-h-[220px] overflow-hidden bg-gradient-to-br from-[#E4EFFB] via-[#D6E7F8] to-[#C5DCF1]">
      {image ? (
        <img
          src={image}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      ) : (
        <>
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:35px_35px]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/70 bg-white/65 text-blue-800 shadow-sm backdrop-blur">
              <Building2 size={32} strokeWidth={1.3} />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-600">
              Property photograph
            </p>
          </div>
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1B3A]/15 to-transparent" />
    </div>
  );
}

/* =================================
   MAIN PAGE
================================= */

export default function PropertiesPage() {
  const features = [
    {
      number: "01",
      icon: Building2,
      title: "Keep every property organized",
      shortTitle: "Property records",
      description:
        "Give every property its own record. Store essential details such as its name, location and property type, so important information is always easy to find.",
      visual: "property",
      points: [
        "Property names and descriptions",
        "Location and property type",
        "A clear record for each property",
      ],
      benefit: "Know exactly what you manage.",
    },
    {
      number: "02",
      icon: Layers3,
      title: "Stay on top of every unit",
      shortTitle: "Unit management",
      description:
        "Organize the individual spaces within your properties. Keep unit details together and understand how each unit relates to its parent property.",
      visual: "units",
      points: [
        "Individual unit information",
        "Bedroom and bathroom details",
        "Occupancy and unit status",
      ],
      benefit: "See how your properties are structured.",
    },
    {
      number: "03",
      icon: Users,
      title: "Keep tenant information connected",
      shortTitle: "Tenant records",
      description:
        "Maintain tenant details and connect tenancy information to the correct unit. Spend less time searching through disconnected records.",
      visual: "tenants",
      points: [
        "Tenant information",
        "Tenancy details and dates",
        "Tenant-to-unit associations",
      ],
      benefit: "Know who occupies each unit.",
    },
    {
      number: "04",
      icon: Wallet,
      title: "Make payment records easier to manage",
      shortTitle: "Payment tracking",
      description:
        "Record rental payments and keep relevant payment details together, including amounts, dates and payment methods.",
      visual: "payments",
      points: [
        "Payment amounts and dates",
        "Payment methods and status",
        "Organized rental payment history",
      ],
      benefit: "Keep payment information within reach.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: Building2,
      title: "Create your property records",
      description:
        "Start by adding your properties and entering their essential information, including names, locations and property types.",
    },
    {
      number: "02",
      icon: Layers3,
      title: "Add and organize your units",
      description:
        "Create individual units under each property and keep their details and occupancy information organized.",
    },
    {
      number: "03",
      icon: Users,
      title: "Connect your tenants",
      description:
        "Add tenant information and associate each tenancy with the appropriate unit.",
    },
    {
      number: "04",
      icon: Wallet,
      title: "Maintain payment records",
      description:
        "Record rental payments and keep the important details of each transaction together.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8FBFF] text-slate-700">
      <style>{`
        @keyframes propertiesHeroFloatUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes propertiesVisualReveal {
          from {
            opacity: 0;
            transform: translateX(35px) scale(.97);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        .properties-hero-content {
          animation: propertiesHeroFloatUp 1s ease-out both;
        }

        .properties-hero-visual {
          animation: propertiesVisualReveal 1.1s ease-out .15s both;
        }

        .properties-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity 750ms cubic-bezier(.22,1,.36,1),
            transform 750ms cubic-bezier(.22,1,.36,1);
          transition-delay: var(--delay, 0ms);
        }

        .properties-reveal.properties-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .properties-feature-row {
          transition:
            border-color 300ms ease,
            box-shadow 300ms ease,
            background-color 300ms ease;
        }

        .properties-feature-row:hover {
          border-color: #C6D9F1;
          box-shadow: 0 18px 40px -30px rgba(11,27,58,.3);
          background-color: #FFFFFF;
        }

        .properties-property-card {
          transition:
            transform 300ms ease,
            box-shadow 300ms ease,
            border-color 300ms ease;
        }

        .properties-property-card:hover {
          transform: translateY(-5px);
          border-color: #C6D9F1;
          box-shadow: 0 22px 45px -28px rgba(11,27,58,.3);
        }

        .properties-step-number {
          transition: background-color 300ms ease, color 300ms ease;
        }

        .properties-step:hover .properties-step-number {
          background-color: #0B1B3A;
          color: white;
        }

        @media (prefers-reduced-motion: reduce) {
          .properties-hero-content,
          .properties-hero-visual {
            animation: none !important;
          }

          .properties-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .properties-feature-row,
          .properties-property-card,
          .properties-step-number {
            transition: none;
          }
        }
      `}</style>

      {/* =================================
          HERO SECTION - PRESERVED
      ================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#031735] via-[#08294F] to-[#0B477D] text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-20 -top-40 h-[500px] w-[500px] rounded-full bg-cyan-400/15 blur-[100px]" />
          <div className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-blue-400/15 blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.4)_1px,transparent_1px)] [background-size:55px_55px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-12 lg:py-28">
          <div className="properties-hero-content">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-cyan-100 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              PROPERTY MANAGEMENT MADE SIMPLE
            </div>

            <h1 className="mt-8 max-w-xl text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-[62px]">
              Manage your properties.
              <span className="mt-2 block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                Stay in control.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-blue-100/80 sm:text-lg">
              A smarter way to organize your properties, manage units,
              maintain tenant records and keep track of rental payments.
              Everything important, brought together in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#0B1B3A] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-cyan-50"
              >
                Get started
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#property-features"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore features
                <ChevronRight size={16} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/15 pt-7">
              {[
                "Organized property records",
                "Connected management",
                "Clear information",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-blue-100/80"
                >
                  <CheckCircle2 size={15} className="text-cyan-300" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="properties-hero-visual relative py-5 lg:py-8">
            <DashboardPreview />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />
      </section>

      {/* =================================
          SMARTER APPROACH - PRESERVED
      ================================== */}

      <section className="relative px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-blue-100/50 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
            <Reveal>
              <SectionLabel icon={LayoutDashboard}>
                A smarter approach
              </SectionLabel>

              <h2 className="mt-5 max-w-2xl text-3xl font-extrabold leading-[1.15] tracking-[-0.045em] text-[#0B1B3A] sm:text-4xl lg:text-[48px]">
                Your properties deserve
                <span className="block bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">
                  more organized management.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                A property comes with many moving parts. From individual
                units and tenant information to tenancy records and rental
                payments, keeping everything organized matters. PropertyMS
                brings these important activities into one structured
                management experience.
              </p>

              <Link
                to="/register"
                className="group mt-7 inline-flex items-center gap-2 rounded-lg bg-[#0B1B3A] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                Get started
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-100 to-cyan-100 opacity-70 blur-xl" />

                <div className="relative overflow-hidden rounded-2xl border border-[#DCE7F5] bg-white p-5 shadow-[0_18px_50px_-30px_rgba(11,27,58,.3)] sm:p-7">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                    <div>
                      <p className="text-sm font-extrabold text-[#0B1B3A]">
                        Your management workspace
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Everything connected in one place
                      </p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <LayoutDashboard size={20} />
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                      {
                        icon: Building2,
                        title: "Properties",
                        detail: "Building records",
                        color: "bg-blue-50 text-blue-700",
                      },
                      {
                        icon: Layers3,
                        title: "Units",
                        detail: "Space organization",
                        color: "bg-cyan-50 text-cyan-700",
                      },
                      {
                        icon: Users,
                        title: "Tenants",
                        detail: "Tenant information",
                        color: "bg-indigo-50 text-indigo-700",
                      },
                      {
                        icon: Wallet,
                        title: "Payments",
                        detail: "Rental records",
                        color: "bg-emerald-50 text-emerald-700",
                      },
                    ].map((item, index) => (
                      <div
                        key={item.title}
                        className={`rounded-xl border border-slate-100 p-4 ${
                          index === 0 ? "bg-[#F8FBFF]" : "bg-white"
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}
                        >
                          <item.icon size={19} />
                        </div>
                        <p className="mt-3 text-base font-extrabold text-[#0B1B3A]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#F0F6FD] p-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-700 shadow-sm">
                      <Check size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#0B1B3A]">
                        One connected workspace
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Essential property records, organized together.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="mt-12">
            <div className="grid overflow-hidden rounded-2xl border border-[#DCE7F5] bg-white shadow-sm sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Building2, title: "Property records", number: "01" },
                { icon: Layers3, title: "Unit organization", number: "02" },
                { icon: Users, title: "Tenant information", number: "03" },
                { icon: Wallet, title: "Payment records", number: "04" },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className={`flex items-center gap-4 p-5 ${
                    index !== 3
                      ? "border-b border-[#E7EEF7] sm:border-b-0 sm:border-r"
                      : ""
                  }`}
                >
                  <span className="text-xs font-extrabold text-blue-300">
                    {item.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <item.icon size={19} />
                  </div>
                  <p className="text-sm font-bold text-[#0B1B3A] sm:text-base">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================
          WHAT YOU CAN MANAGE
      ================================== */}

      <section
        id="property-features"
        className="border-y border-[#E7EEF7] bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-14 grid items-end gap-7 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
            <div className="max-w-2xl">
              <SectionLabel icon={Layers3}>
                What you can manage
              </SectionLabel>

              <h2 className="mt-6 max-w-xl text-3xl font-extrabold leading-[1.12] tracking-[-0.045em] text-[#0B1B3A] sm:text-4xl lg:text-[48px]">
                Less time searching.
                <span className="mt-1 block text-blue-700">
                  More time managing.
                </span>
              </h2>
            </div>

            <div className="max-w-xl border-l-2 border-blue-100 pl-5 sm:pl-7 lg:justify-self-end">
              <p className="text-base leading-8 text-slate-500 sm:text-[17px]">
                The essential tools for managing your properties are brought
                together in one workspace. Each area helps you keep a different
                part of your property operations in order.
              </p>
            </div>
          </Reveal>

          <div className="space-y-5">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isReversed = index % 2 !== 0;

              return (
                <Reveal key={feature.number} delay={index * 80}>
                  <article
                    className={`properties-feature-row grid overflow-hidden rounded-2xl border border-[#E2EAF4] bg-[#F8FBFF] lg:grid-cols-2 ${
                      isReversed ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold tracking-[0.16em] text-blue-500">
                          {feature.number} / 04
                        </span>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-700">
                          <Icon size={23} />
                        </div>
                      </div>

                      <h3 className="mt-6 max-w-md text-2xl font-extrabold leading-tight tracking-tight text-[#0B1B3A] sm:text-3xl lg:text-[34px]">
                        {feature.title}
                      </h3>

                      <p className="mt-4 max-w-lg text-base leading-7 text-slate-500 sm:leading-8">
                        {feature.description}
                      </p>

                      <div className="mt-6 space-y-3.5">
                        {feature.points.map((point) => (
                          <div
                            key={point}
                            className="flex items-center gap-3 text-sm font-semibold text-slate-600 sm:text-base"
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                              <Check size={14} strokeWidth={3} />
                            </span>
                            {point}
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 flex items-center gap-3 border-t border-[#E2EAF4] pt-5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-blue-700">
                          <TrendingUp size={18} />
                        </div>
                        <p className="text-sm font-bold text-[#0B1B3A]">
                          {feature.benefit}
                        </p>
                      </div>
                    </div>

                    <div className="flex min-w-0 items-center justify-center border-t border-[#E2EAF4] bg-[#F1F6FC] p-5 sm:p-8 lg:border-l lg:border-t-0">
                      <FeatureVisual type={feature.visual} />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================
          PROPERTY PORTFOLIO
      ================================== */}

      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <SectionLabel icon={Building2}>
                Property portfolio
              </SectionLabel>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-[-0.045em] text-[#0B1B3A] sm:text-4xl lg:text-[48px]">
                Every property has
                <span className="block text-blue-700">
                  its own story.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-base leading-7 text-slate-500 sm:leading-8">
                Keep the details of your residential and commercial properties
                organized, accessible and connected to the units they contain.
              </p>
            </div>

            <Link
              to="/register"
              className="group inline-flex w-fit items-center gap-3 rounded-xl bg-[#0B1B3A] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Create your workspace
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>

          <Reveal>
            <article className="properties-property-card grid overflow-hidden rounded-3xl border border-[#DFE8F3] bg-white lg:grid-cols-[1.1fr_.9fr]">
              <div className="min-h-[300px] lg:min-h-[470px]">
                <PropertyImage
                  image={properties[0].image}
                  name={properties[0].name}
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                  <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700">
                    Featured property example
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0B1B3A] sm:text-3xl">
                  {properties[0].name}
                </h3>

                <p className="mt-3 flex items-center gap-2 text-base text-slate-500">
                  <MapPin size={17} className="shrink-0 text-blue-600" />
                  {properties[0].location}
                </p>

                <p className="mt-5 text-base leading-7 text-slate-500">
                  {properties[0].description}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#E6EDF6] bg-[#F8FBFF] p-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Layers3 size={16} />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        Total units
                      </span>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-[#0B1B3A]">
                      12
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E6EDF6] bg-[#F8FBFF] p-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <House size={16} />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        Property type
                      </span>
                    </div>
                    <p className="mt-3 text-base font-extrabold text-[#0B1B3A]">
                      Residential
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <ShieldCheck size={20} />
                  </div>
                  <p className="text-sm leading-6 text-slate-500">
                    Keep property details and unit information connected
                    within your workspace.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {properties.slice(1).map((property, index) => (
              <Reveal key={property.name} delay={index * 100}>
                <article className="properties-property-card h-full overflow-hidden rounded-2xl border border-[#DFE8F3] bg-white">
                  <div className="h-[230px]">
                    <PropertyImage
                      image={property.image}
                      name={property.name}
                    />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                        {property.type}
                      </span>
                      <span className="text-sm font-semibold text-slate-400">
                        {property.units}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold text-[#0B1B3A] sm:text-2xl">
                      {property.name}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                      <MapPin size={15} className="shrink-0 text-blue-600" />
                      {property.location}
                    </p>

                    <p className="mt-4 text-base leading-7 text-slate-500">
                      {property.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="text-sm font-medium text-slate-400">
                        Property example
                      </span>
                      <Building2 size={19} className="text-blue-600" />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            These are illustrative examples. Actual property records are
            available within the registered workspace.
          </p>
        </div>
      </section>

      {/* =================================
          MANAGEMENT WORKFLOW
      ================================== */}

      <section className="border-y border-[#E5EDF7] bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto mb-16 max-w-2xl text-center">
            <SectionLabel icon={ClipboardList}>
              Getting started
            </SectionLabel>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-[-0.045em] text-[#0B1B3A] sm:text-4xl lg:text-[48px]">
              A clear process.
              <span className="block text-blue-700">
                From property to payment.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-500 sm:leading-8">
              Build your management workspace one step at a time. PropertyMS
              helps you connect the essential records that keep your property
              operations organized.
            </p>
          </Reveal>

          <div className="relative">
            <div className="absolute left-[8.33%] right-[8.33%] top-7 hidden h-px bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 lg:block" />

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <Reveal key={step.number} delay={index * 100}>
                    <article className="properties-step relative h-full text-center lg:text-left">
                      <div className="flex items-center justify-center lg:justify-start">
                        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-[#F1F6FC] text-blue-700 shadow-sm">
                          <Icon size={23} />
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
                        <span className="properties-step-number flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-[10px] font-extrabold text-blue-700">
                          {step.number}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-[0.13em] text-slate-400">
                          Step {index + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#0B1B3A]">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-base leading-7 text-slate-500">
                        {step.description}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={150} className="mt-16">
            <div className="flex flex-col gap-5 rounded-2xl border border-[#DFE9F5] bg-[#F8FBFF] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                  <LayoutDashboard size={20} />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#0B1B3A] sm:text-lg">
                    Everything starts with your workspace.
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                    Set up your property records and build a connected
                    management structure as you go.
                  </p>
                </div>
              </div>

              <Link
                to="/register"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0B1B3A] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                Create an account
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================
          FINAL CTA - REDESIGNED
      ================================== */}

      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal className="mx-auto max-w-7xl">
          <div className="relative isolate overflow-hidden rounded-[28px] border border-[#173B68] bg-gradient-to-br from-[#061A38] via-[#0B2D56] to-[#0C4779] shadow-[0_30px_80px_-35px_rgba(11,27,58,.55)]">
            {/* Background design elements */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -right-24 -top-36 h-[420px] w-[420px] rounded-full bg-cyan-400/15 blur-[90px]" />
              <div className="absolute -bottom-40 left-[25%] h-[350px] w-[350px] rounded-full bg-blue-400/15 blur-[100px]" />
              <div className="absolute inset-0 opacity-[0.055] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:42px_42px]" />
            </div>

            <div className="relative grid gap-12 p-7 sm:p-10 lg:grid-cols-[1fr_.75fr] lg:items-center lg:gap-16 lg:p-14">
              {/* CTA message */}
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-white/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-cyan-100 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  A better way to stay organized
                </div>

                <h2 className="mt-7 text-3xl font-extrabold leading-[1.13] tracking-[-0.045em] text-white sm:text-4xl lg:text-[48px]">
                  Bring everything
                  <span className="block bg-gradient-to-r from-blue-200 to-cyan-300 bg-clip-text text-transparent">
                    under one roof.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base sm:leading-8">
                  Your properties, units, tenants and rental payment records
                  deserve a more organized home. Get started with PropertyMS
                  and manage the details that matter from one connected
                  workspace.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {[
                    "Organized records",
                    "Clear property overview",
                    "Connected information",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-semibold text-blue-100/85"
                    >
                      <CheckCircle2 size={15} className="text-cyan-300" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA action panel */}
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl bg-cyan-300/10 blur-2xl" />

                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.09] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
                  <div className="flex items-center justify-between border-b border-white/15 pb-5">
                    <div>
                      <p className="text-sm font-extrabold text-white">
                        Your PropertyMS workspace
                      </p>
                      <p className="mt-1 text-xs text-blue-100/60">
                        Everything starts here.
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan-200">
                      <LayoutDashboard size={21} />
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {[
                      { icon: Building2, label: "Properties" },
                      { icon: Layers3, label: "Units" },
                      { icon: Users, label: "Tenants" },
                      { icon: Wallet, label: "Payments" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                          <item.icon size={17} />
                        </div>
                        <span className="text-xs font-bold text-white sm:text-sm">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/register"
                    className="group mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-extrabold text-[#0B1B3A] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-cyan-50 hover:shadow-cyan-950/20"
                  >
                    Create your workspace
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <p className="mt-4 text-center text-[11px] text-blue-100/60">
                    A more organized approach to property management.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom feature strip */}
            <div className="relative grid grid-cols-2 border-t border-white/10 bg-[#04172F]/40 sm:grid-cols-4">
              {[
                { icon: Building2, label: "Properties" },
                { icon: Layers3, label: "Units" },
                { icon: Users, label: "Tenants" },
                { icon: Wallet, label: "Payments" },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-center gap-2.5 px-3 py-5 text-xs font-bold text-blue-100/80 sm:text-sm ${
                    index < 2
                      ? "border-b border-white/10 sm:border-b-0"
                      : ""
                  } ${
                    index % 2 === 0
                      ? "border-r border-white/10"
                      : ""
                  } ${
                    index === 1 ? "sm:border-r" : ""
                  }`}
                >
                  <item.icon size={17} className="text-cyan-300" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}