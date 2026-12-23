
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  House,
  Users,
  CreditCard,
  FileText,
  ShieldCheck,
  BarChart3,
  Wrench,
  Bell,
  CalendarDays,
  CheckCircle2,
  BrainCircuit,
  Activity,
  Droplets,
  Thermometer,
  Zap,
  Wifi,
  Gauge,
  ClipboardCheck,
  Sparkles,
  LockKeyhole,
  Clock3,
  Layers3,
  ChartNoAxesCombined,
} from "lucide-react";

const overviewFeatures = [
  {
    icon: Building2,
    title: "Property Management",
    description:
      "Register properties, organize units and manage your entire property portfolio from one place.",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: Users,
    title: "Tenant Management",
    description:
      "Keep tenant information organized, accessible and securely connected to their tenancy records.",
    iconBg: "bg-cyan-50",
    iconColor: "text-cyan-600",
  },
  {
    icon: CreditCard,
    title: "Payment Tracking",
    description:
      "Monitor rental payments, deposits, payment dates and outstanding balances with ease.",
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
  {
    icon: Wrench,
    title: "Maintenance Management",
    description:
      "Organize maintenance requests, track reported problems and improve property maintenance.",
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
  },
];

const managementFeatures = [
  {
    icon: House,
    title: "Property Records",
    description:
      "Maintain detailed records of your properties, including addresses, property types and ownership information.",
  },
  {
    icon: Layers3,
    title: "Unit Organization",
    description:
      "Add and organize individual units while monitoring their availability and occupancy status.",
  },
  {
    icon: Users,
    title: "Tenant Allocation",
    description:
      "Connect tenants to their assigned units and maintain accurate tenancy information.",
  },
  {
    icon: CalendarDays,
    title: "Tenancy Tracking",
    description:
      "Keep track of lease start dates, end dates, deposits and tenancy status.",
  },
];

const paymentFeatures = [
  {
    icon: CreditCard,
    title: "Payment Records",
    description:
      "Record rental payments and keep payment information connected to the correct tenancy.",
  },
  {
    icon: Clock3,
    title: "Payment Monitoring",
    description:
      "Review payment dates, due dates and payment statuses to stay on top of rental collections.",
  },
  {
    icon: FileText,
    title: "Financial Records",
    description:
      "Keep payment information organized for easier financial reviews and reporting.",
  },
];

const smartFeatures = [
  {
    icon: Droplets,
    title: "Water Leakage Detection",
    description:
      "Use connected water sensors to identify possible leakage and notify property managers.",
    iconBg: "bg-cyan-50",
    iconColor: "text-cyan-600",
  },
  {
    icon: Thermometer,
    title: "Temperature Monitoring",
    description:
      "Collect temperature readings to help monitor the environmental conditions of a property.",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    icon: Zap,
    title: "Electricity Monitoring",
    description:
      "Monitor electricity consumption and identify unusual usage patterns through connected devices.",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    icon: Activity,
    title: "Property Condition Monitoring",
    description:
      "Collect sensor information to help identify possible property condition and maintenance issues.",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
];

const aiCapabilities = [
  "Analyze sensor readings and property information.",
  "Identify unusual patterns and potential property faults.",
  "Generate property health scores and risk assessments.",
  "Recommend preventive maintenance actions.",
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div
      className={`max-w-2xl ${
        centered ? "mx-auto text-center" : ""
      }`}
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-700">
          {eyebrow}
        </span>
      </div>

      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#07172E] sm:text-4xl lg:text-[42px]">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
        {description}
      </p>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_8px_30px_rgba(15,39,75,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_18px_40px_rgba(15,39,75,0.09)]">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
        <Icon size={23} strokeWidth={1.8} />
      </div>

      <h3 className="text-base font-bold text-[#102B50]">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function Features() {
  return (
    <main className="overflow-hidden bg-[#F8FBFF]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#07172E]">
        {/* Background effects */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-52 left-[20%] h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "68px 68px",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-28">

          {/* Hero text */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2">
              <Sparkles size={14} className="text-cyan-300" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-100">
                Powerful Features
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.13] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Everything You Need.
              <span className="mt-2 block bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300 bg-clip-text text-transparent">
                All In One Place.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Take control of your property operations with a smarter
              way to manage properties, tenants, rental payments and
              maintenance — all through one connected platform.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Get Started
                <ArrowRight size={17} />
              </a>

              <a
                href="#core-features"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-blue-300 hover:bg-white/5"
              >
                Explore Features
                <ArrowDownIcon />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <ShieldCheck size={17} className="text-cyan-300" />
                Secure management
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Activity size={17} className="text-cyan-300" />
                Intelligent monitoring
              </div>
            </div>
          </div>

          {/* Hero visual placeholder */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -inset-5 rounded-[35px] bg-blue-500/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-[#102B50] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.3)]">
              <div className="flex items-center justify-between border-b border-white/10 px-3 pb-4 pt-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                    <Building2 size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      PropertyMS
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Management Overview
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[10px] font-medium text-emerald-300">
                    System active
                  </span>
                </div>
              </div>

              {/* Replace this preview with a real dashboard image later */}
              <div className="relative mt-3 flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-blue-300/30 bg-gradient-to-br from-[#173A67] via-[#102B50] to-[#0B1B3A] p-5 sm:min-h-[350px]">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-blue-100">
                        Portfolio Overview
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        Your property activity at a glance
                      </p>
                    </div>
                    <ChartNoAxesCombined size={20} className="text-cyan-300" />
                  </div>

                  <div className="mt-7 grid grid-cols-2 gap-3">
                    {[
                      { label: "Properties", value: "Manage", icon: Building2 },
                      { label: "Tenants", value: "Organize", icon: Users },
                      { label: "Payments", value: "Track", icon: CreditCard },
                      { label: "Maintenance", value: "Monitor", icon: Wrench },
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.label}
                          className="rounded-xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm"
                        >
                          <Icon size={19} className="text-blue-300" />
                          <p className="mt-4 text-sm font-semibold text-white">
                            {item.value}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {item.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="relative mt-5 flex items-center justify-between rounded-xl border border-cyan-300/15 bg-cyan-300/[0.07] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-cyan-300" />
                    <span className="text-xs font-medium text-blue-100">
                      Intelligent property management
                    </span>
                  </div>
                  <ArrowUpRight size={16} className="text-cyan-300" />
                </div>
              </div>

              <p className="px-2 pb-1 pt-3 text-center text-[10px] text-slate-400">
                Dashboard preview placeholder
              </p>
            </div>

            {/* Floating icon */}
            <div className="absolute -bottom-5 -left-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100/20 bg-[#102B50] text-cyan-300 shadow-xl">
              <ShieldCheck size={25} />
            </div>
          </div>
        </div>
      </section>

      {/* QUICK FEATURE OVERVIEW */}
      <section
        id="core-features"
        className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20"
      >
        <SectionHeading
          eyebrow="Platform capabilities"
          title="Everything Working Together."
          description="A connected collection of tools designed to simplify the everyday responsibilities of property owners and managers."
          centered
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {overviewFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_8px_30px_rgba(15,39,75,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,39,75,0.09)]"
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${feature.iconBg} ${feature.iconColor} transition duration-300 group-hover:scale-105`}>
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <h3 className="text-base font-bold text-[#102B50]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {feature.description}
                </p>

                <div className="mt-5 flex items-center gap-1 text-xs font-semibold text-blue-600">
                  Platform feature
                  <ArrowUpRight size={14} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROPERTY MANAGEMENT SECTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

          <div>
            <SectionHeading
              eyebrow="Property management"
              title="Your Properties. Better Organized."
              description="Bring your property information into one organized space. Manage property records, individual units and tenant allocations without losing track of important details."
            />

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {managementFeatures.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  {...feature}
                />
              ))}
            </div>
          </div>

          {/* Property image placeholder */}
          <div className="relative">
            <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-blue-100/70 blur-3xl" />

            <div className="relative overflow-hidden rounded-[28px] border border-slate-100 bg-[#EDF5FF] p-3 shadow-[0_25px_65px_rgba(15,39,75,0.10)]">
              <div className="relative flex min-h-[410px] items-center justify-center overflow-hidden rounded-[21px] border border-dashed border-blue-300 bg-gradient-to-br from-[#DCEBFF] via-[#EAF4FF] to-[#D7F1FA]">
                <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-blue-300/30 blur-3xl" />
                <div className="absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-cyan-300/30 blur-3xl" />

                <div className="relative max-w-xs px-6 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-white bg-white/80 text-blue-600 shadow-lg">
                    <Building2 size={38} strokeWidth={1.4} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#102B50]">
                    Property Portfolio Preview
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    A dedicated visual area for your property management dashboard or property portfolio image.
                  </p>

                  <span className="mt-5 inline-flex rounded-full border border-blue-200 bg-white/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                    Image placeholder
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#102B50]">
                  Organized records
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Properties and units in one place
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TENANT MANAGEMENT SECTION */}
      <section className="bg-[#F8FBFF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

            <div>
              <SectionHeading
                eyebrow="Tenant experience"
                title="A Better Way to Manage Tenancies."
                description="Keep tenant information and tenancy records connected. Give property managers a clearer view of who occupies each unit and the details associated with every tenancy."
              />

              <div className="mt-8 space-y-4">
                {[
                  "Organized tenant information",
                  "Clear unit and tenant allocation",
                  "Lease start and end date tracking",
                  "Centralized tenancy records",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <CheckCircle2 size={15} />
                    </div>
                    <p className="text-sm font-medium text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tenant visual panel */}
            <div className="relative overflow-hidden rounded-[28px] border border-blue-100 bg-white p-6 shadow-[0_20px_60px_rgba(15,39,75,0.07)] sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-bold text-[#102B50]">
                    Tenancy Overview
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    An organized view of tenancy information
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Users size={21} />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  { name: "Tenant information", detail: "Personal and contact records", icon: Users },
                  { name: "Unit allocation", detail: "Connected property and unit records", icon: House },
                  { name: "Lease information", detail: "Tenancy dates and status", icon: FileText },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.name}
                      className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-[#F8FBFF] p-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                        <Icon size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#102B50]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.detail}
                        </p>
                      </div>

                      <CheckCircle2 size={18} className="shrink-0 text-emerald-500" />
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#102B50] to-[#17477B] p-5 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
                    <ShieldCheck size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">
                      Structured tenant records
                    </p>
                    <p className="mt-1 text-xs text-blue-100/70">
                      Keep important tenancy information organized.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAYMENT SECTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

          {/* Payment visual */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-[28px] border border-slate-100 bg-[#F8FBFF] p-5 shadow-[0_20px_60px_rgba(15,39,75,0.07)] sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#102B50]">
                    Payment Management
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Organized rental payment records
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <CreditCard size={22} />
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-gradient-to-br from-[#102B50] to-[#17477B] p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-blue-100">
                    Payment records
                  </span>
                  <BarChart3 size={20} className="text-cyan-300" />
                </div>

                <div className="mt-7 flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold">
                      Track with clarity
                    </p>
                    <p className="mt-2 text-xs text-blue-100/70">
                      Review rental payments and their statuses.
                    </p>
                  </div>
                  <ArrowUpRight size={25} className="text-cyan-300" />
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Payments", icon: CreditCard, color: "text-blue-600", bg: "bg-blue-50" },
                  { label: "Due dates", icon: CalendarDays, color: "text-orange-600", bg: "bg-orange-50" },
                  { label: "Records", icon: FileText, color: "text-cyan-600", bg: "bg-cyan-50" },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-100 bg-white p-4 text-center"
                    >
                      <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl ${item.bg} ${item.color}`}>
                        <Icon size={19} />
                      </div>
                      <p className="mt-3 text-xs font-semibold text-[#102B50]">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Payment management"
              title="Stay In Control of Rental Payments."
              description="Keep rental payment information organized and accessible. Monitor payment records, review due dates and maintain a clearer picture of rental collections."
            />

            <div className="mt-9 space-y-5">
              {paymentFeatures.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <feature.icon size={21} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#102B50]">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MAINTENANCE SECTION */}
      <section className="bg-[#F8FBFF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

            <div>
              <SectionHeading
                eyebrow="Maintenance and complaints"
                title="Keep Property Issues From Getting Lost."
                description="Create a more organized approach to property maintenance. Bring reported issues and maintenance information into a centralized system where they can be reviewed and followed up."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <FeatureCard
                  icon={Bell}
                  title="Complaint Tracking"
                  description="Keep tenant-reported issues organized and easier to review."
                />
                <FeatureCard
                  icon={ClipboardCheck}
                  title="Maintenance Records"
                  description="Maintain records of property issues and maintenance activities."
                />
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[28px] bg-[#102B50] p-7 text-white shadow-[0_25px_60px_rgba(15,39,75,0.16)] sm:p-9">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-blue-500/20 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
                      Maintenance workspace
                    </p>
                    <h3 className="mt-2 text-xl font-bold">
                      Property Care Overview
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                    <Wrench size={23} />
                  </div>
                </div>

                <div className="mt-9 space-y-4">
                  {[
                    { icon: Droplets, title: "Water-related issue", desc: "Reported property problem", color: "text-cyan-300" },
                    { icon: Zap, title: "Electrical concern", desc: "Maintenance information", color: "text-amber-300" },
                    { icon: Building2, title: "Property inspection", desc: "Property maintenance record", color: "text-blue-300" },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                      >
                        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ${item.color}`}>
                          <Icon size={21} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs text-blue-100/60">
                            {item.desc}
                          </p>
                        </div>

                        <ArrowUpRight size={17} className="ml-auto text-blue-200/60" />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <p className="text-xs leading-6 text-blue-100/70">
                    A centralized approach to handling property complaints and maintenance information.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI AND IOT SECTION */}
      <section className="relative isolate overflow-hidden bg-[#07172E] py-20 sm:py-24">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2">
              <Sparkles size={14} className="text-cyan-300" />
              <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-cyan-200">
                Intelligent Technology
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Making Property Management
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Smarter and More Proactive.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              Go beyond traditional property management with connected
              devices and intelligent analysis designed to help identify
              potential property problems earlier.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-2">

            {/* IoT card */}
            <div className="overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-cyan-300">
                  <Wifi size={27} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
                    Internet of Things
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Real-Time Property Monitoring
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-300">
                Connected sensors collect information about selected
                property conditions and send readings to the system for
                monitoring and analysis.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {smartFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${feature.iconBg} ${feature.iconColor}`}>
                        <Icon size={20} />
                      </div>

                      <p className="text-xs font-bold leading-5 text-white">
                        {feature.title}
                      </p>
                      <p className="mt-2 text-[11px] leading-5 text-slate-400">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-xl border border-cyan-300/15 bg-cyan-300/[0.06] p-4">
                <Activity size={18} className="shrink-0 text-cyan-300" />
                <p className="text-xs leading-5 text-blue-100">
                  Sensor readings provide information about property conditions.
                </p>
              </div>
            </div>

            {/* AI card */}
            <div className="relative overflow-hidden rounded-[26px] border border-blue-400/20 bg-gradient-to-br from-[#123762] via-[#102B50] to-[#0B1B3A] p-6 sm:p-8">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-400/15 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300">
                    <BrainCircuit size={29} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
                      Artificial Intelligence
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-white">
                      Predictive Property Health
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  The AI module analyzes sensor readings, historical
                  maintenance records and tenant complaints to identify
                  possible faults and support preventive maintenance.
                </p>

                {/* AI visual placeholder */}
                <div className="mt-7 flex min-h-[170px] items-center justify-center overflow-hidden rounded-2xl border border-dashed border-blue-300/30 bg-white/[0.04]">
                  <div className="px-5 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
                      <BrainCircuit size={34} strokeWidth={1.4} />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-white">
                      AI Analysis Visual
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Illustration or predictive analytics image can be added here.
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-4">
                  {aiCapabilities.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-cyan-300" />
                      <p className="text-sm leading-6 text-blue-50/90">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 text-center">
            <p className="text-sm leading-7 text-slate-300">
              Connected technology helps transform property management
              from simply recording problems into identifying and
              responding to potential risks.
            </p>
          </div>
        </div>
      </section>

      {/* SECURITY SECTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

          <div>
            <SectionHeading
              eyebrow="Security and reliability"
              title="Your Information Deserves Protection."
              description="PropertyMS is designed around structured access and responsible information management, helping keep property and tenant information organized and protected."
            />

            <div className="mt-8 space-y-5">
              {[
                {
                  icon: LockKeyhole,
                  title: "Secure Authentication",
                  desc: "User authentication helps protect access to private areas of the platform.",
                },
                {
                  icon: ShieldCheck,
                  title: "Role-Based Access",
                  desc: "Different user roles support appropriate access to system functions.",
                },
                {
                  icon: Layers3,
                  title: "Centralized Information",
                  desc: "Keep important property management records in one organized platform.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[#102B50]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#EAF3FF] via-[#F5FAFF] to-[#DDF5FA] p-8">
            <div className="absolute -right-12 -top-12 h-52 w-52 rounded-full bg-blue-200/50 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-52 w-52 rounded-full bg-cyan-200/50 blur-3xl" />

            <div className="relative max-w-sm text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] border border-white bg-white/80 text-blue-600 shadow-[0_15px_35px_rgba(15,39,75,0.10)]">
                <ShieldCheck size={48} strokeWidth={1.3} />
              </div>

              <h3 className="mt-7 text-2xl font-bold text-[#102B50]">
                Built Around Trust.
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                A structured platform designed to support secure,
                organized and responsible property management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F8FBFF] px-5 py-20 sm:px-8 sm:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-gradient-to-br from-[#102B50] via-[#0B2343] to-[#07172E] px-6 py-14 text-center shadow-[0_25px_70px_rgba(15,39,75,0.16)] sm:px-12 sm:py-16">
          <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-cyan-300">
              <Building2 size={27} />
            </div>

            <h2 className="mt-7 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Ready for a Smarter Way to Manage Properties?
            </h2>

            <p className="mt-5 text-sm leading-7 text-blue-100/75 sm:text-base">
              Bring your property operations together with a platform
              designed to make management more organized, efficient
              and intelligent.
            </p>

            <a
              href="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
            >
              Get Started Today
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}

function ArrowDownIcon() {
  return <ArrowRight size={16} className="rotate-90" />;
}
