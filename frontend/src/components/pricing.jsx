import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Building2,
  Home,
  Crown,
  ShieldCheck,
  Users,
  Wallet,
  CreditCard,
  ChartNoAxesCombined,
  Headphones,
  Clock3,
  Sparkles,
  CheckCircle2,
  CalendarDays,
  HelpCircle,
  Layers3,
  MoveUpRight,
  BadgeCheck,
  Building,
} from "lucide-react";

/* HERO ENTRANCE ANIMATION */
const heroAnimationStyles = `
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

  @media (prefers-reduced-motion: reduce) {
    .features-hero-enter,
    .features-hero-enter-delay {
      animation: none;
      opacity: 1;
      transform: none;
    }
  }
`;

const plans = [
  {
    name: "Starter",
    subtitle: "For independent landlords",
    description:
      "The essentials you need to keep your properties, tenants and rent records organized.",
    monthly: 79,
    yearly: 790,
    units: "Up to 10 units",
    icon: Home,
    color: "blue",
    features: [
      "Single property management",
      "Unit management",
      "Tenant management",
      "Tenancy records",
      "Rent payment tracking",
      "Basic dashboard",
      "Standard support",
    ],
  },
  {
    name: "Professional",
    subtitle: "For growing property portfolios",
    description:
      "More capacity and flexibility to manage multiple properties with greater confidence.",
    monthly: 149,
    yearly: 1490,
    units: "Up to 50 units",
    icon: Crown,
    color: "indigo",
    popular: true,
    features: [
      "Everything in Starter",
      "Multiple property management",
      "Expanded unit capacity",
      "Payment history",
      "Property overview",
      "Tenancy overview",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    subtitle: "For established businesses",
    description:
      "A tailored management experience for larger property operations and organizations.",
    price: "Custom",
    units: "50+ units",
    icon: Building2,
    color: "slate",
    features: [
      "Everything in Professional",
      "Higher unit capacity",
      "Custom user permissions",
      "Dedicated onboarding",
      "Custom integrations",
      "Advanced reporting options",
      "Dedicated support arrangements",
    ],
  },
];

const comparison = [
  {
    title: "Property management",
    icon: Building2,
    rows: [
      ["Property management", true, true, true],
      ["Unit management", true, true, true],
      ["Multiple properties", false, true, true],
      ["Unit allowance", "10 units", "50 units", "Custom"],
    ],
  },
  {
    title: "Tenant management",
    icon: Users,
    rows: [
      ["Tenant records", true, true, true],
      ["Tenancy management", true, true, true],
      ["Lease information", true, true, true],
    ],
  },
  {
    title: "Payment management",
    icon: Wallet,
    rows: [
      ["Rent payment records", true, true, true],
      ["Payment history", true, true, true],
    ],
  },
  {
    title: "Support",
    icon: Headphones,
    rows: [
      ["Standard support", true, true, true],
      ["Priority support", false, true, true],
      ["Dedicated support", false, false, true],
    ],
  },
];

const faqs = [
  {
    question: "What is PropertyMS?",
    answer:
      "PropertyMS is an online property management platform that helps landlords organize properties, units, tenants, tenancies and rent payment records from one central dashboard.",
  },
  {
    question: "How does the 14-day free trial work?",
    answer:
      "Eligible new customers can explore the Professional plan for 14 days. The trial gives you time to explore the platform before deciding whether to subscribe.",
  },
  {
    question: "Can I upgrade my subscription?",
    answer:
      "Yes. You can move to a higher plan as your property portfolio grows and you need more unit capacity.",
  },
  {
    question: "Can I manage multiple properties?",
    answer:
      "Yes. PropertyMS is designed to help you manage multiple properties and their units. The available unit allowance depends on your selected plan.",
  },
  {
    question: "What happens when my subscription expires?",
    answer:
      "Your subscription will need to be renewed to continue accessing paid features. PropertyMS should communicate its access and data-retention policy clearly before launch.",
  },
  {
    question: "Which payment methods are supported?",
    answer:
      "Available subscription payment methods will be displayed during checkout once the online payment integration is enabled.",
  },
];

function Eyebrow({ icon: Icon = Sparkles, children }) {
  return (
    <span className="group inline-flex items-center gap-3 rounded-full border border-blue-100/90 bg-white/90 py-1.5 pl-1.5 pr-5 text-sm font-medium tracking-wide text-[#0B1B3A] shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-md hover:shadow-blue-900/10">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-md transition-transform duration-300 group-hover:rotate-3">
        <Icon size={21} strokeWidth={2.2} />
      </span>

      <span>{children}</span>
    </span>
  );
}

function SectionTitle({ eyebrow, icon, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow icon={icon}>{eyebrow}</Eyebrow>

      <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1B3A] sm:text-4xl lg:text-[46px]">
        {title}
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-600">
        {description}
      </p>
    </div>
  );
}

function Feature({ children }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-6 text-slate-600">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <Check size={13} strokeWidth={3} />
      </span>

      {children}
    </li>
  );
}

/* PRICING CARD */
function PricingCard({ plan, yearly, handleNavigation }) {
  const Icon = plan.icon;
  const price = yearly ? plan.yearly : plan.monthly;
  const isPopular = plan.popular;
  const isEnterprise = plan.name === "Enterprise";

  const destination = isEnterprise ? "/contact" : "/register";

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[26px] border transition-all duration-500 hover:-translate-y-2 ${
        isPopular
          ? "border-blue-500 bg-white shadow-[0_25px_70px_rgba(37,99,235,0.15)] ring-1 ring-blue-500/20"
          : "border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,35,75,0.055)] hover:border-blue-200 hover:shadow-[0_24px_55px_rgba(15,35,75,0.11)]"
      }`}
    >
      {isPopular && (
        <div className="absolute right-5 top-5 z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-lg shadow-blue-600/20">
            <Sparkles size={12} />
            Popular
          </span>
        </div>
      )}

      <div
        className={`h-1.5 w-full ${
          isPopular
            ? "bg-linear-to-r from-blue-600 via-indigo-500 to-cyan-400"
            : isEnterprise
              ? "bg-linear-to-r from-slate-400 to-slate-200"
              : "bg-linear-to-r from-blue-200 to-cyan-200"
        }`}
      />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 ${
            isPopular
              ? "bg-linear-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20"
              : "border border-blue-100 bg-blue-50 text-blue-700"
          }`}
        >
          <Icon size={26} strokeWidth={1.8} />
        </div>

        <div className="mt-6">
          <h3 className="text-xl font-extrabold tracking-tight text-[#0B1B3A]">
            {plan.name}
          </h3>

          <p className="mt-1.5 text-sm font-semibold text-blue-700">
            {plan.subtitle}
          </p>

          <p className="mt-3 min-h-18 text-sm leading-6 text-slate-500">
            {plan.description}
          </p>
        </div>

        <div className="mt-6 border-y border-slate-100 py-6">
          {isEnterprise ? (
            <>
              <h4 className="text-4xl font-extrabold tracking-tight text-[#0B1B3A]">
                Custom
              </h4>

              <p className="mt-2 text-sm text-slate-500">
                Pricing based on your requirements
              </p>
            </>
          ) : (
            <>
              <div className="flex items-end gap-1.5">
                <span className="mb-1.5 text-sm font-bold text-slate-500">
                  GH₵
                </span>

                <span className="text-[42px] font-extrabold leading-none tracking-tight text-[#0B1B3A]">
                  {price.toLocaleString("en-GH")}
                </span>

                <span className="mb-1 text-sm text-slate-500">
                  / {yearly ? "year" : "month"}
                </span>
              </div>

              {yearly && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <CheckCircle2 size={14} />
                  Save 2 months with annual billing
                </p>
              )}

              {!yearly && (
                <p className="mt-3 text-xs text-slate-400">
                  Flexible monthly subscription
                </p>
              )}
            </>
          )}
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#F5F8FF] px-4 py-3.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-700 shadow-sm">
            <Building size={18} />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Unit capacity
            </p>

            <p className="text-sm font-extrabold text-[#0B1B3A]">
              {plan.units}
            </p>
          </div>
        </div>

        <div className="mt-7">
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B1B3A]">
            What's included
          </p>

          <ul className="mt-5 space-y-3.5">
            {plan.features.map((feature) => (
              <Feature key={feature}>{feature}</Feature>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-8">
          <a
            href={destination}
            onClick={handleNavigation(destination)}
            className={`group/button flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-4 text-sm font-bold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
              isPopular
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-xl"
                : "border border-slate-200 bg-white text-[#0B1B3A] hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700"
            }`}
          >
            {isEnterprise ? "Talk to our team" : "Get started"}

            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover/button:translate-x-1"
            />
          </a>

          <p className="mt-3 text-center text-xs text-slate-400">
            {isEnterprise
              ? "Let's find the right solution for you."
              : "14-day Professional plan trial available."}
          </p>
        </div>
      </div>
    </article>
  );
}

/* COMPARISON VALUE */
function ComparisonValue({ value, featured }) {
  if (value === true) {
    return (
      <span
        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full ${
          featured
            ? "bg-blue-100 text-blue-700"
            : "bg-emerald-50 text-emerald-600"
        }`}
      >
        <Check size={16} strokeWidth={2.8} />
      </span>
    );
  }

  if (value === false) {
    return <span className="text-base font-medium text-slate-300">—</span>;
  }

  return (
    <span
      className={`inline-flex items-center rounded-lg px-3 py-1.5 text-xs font-bold sm:text-sm ${
        featured
          ? "bg-blue-50 text-blue-700"
          : "bg-slate-100 text-[#0B1B3A]"
      }`}
    >
      {value}
    </span>
  );
}

/* COMPARISON TABLE */
function ComparisonTable({ handleNavigation }) {
  return (
    <div className="mt-14">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold text-[#0B1B3A]">
            Feature breakdown
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Compare what each plan offers before making your decision.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <CheckCircle2 size={15} className="text-emerald-600" />
          Included in plan
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,35,75,0.06)]">
        <div className="overflow-x-auto">
          <div className="min-w-190">
            <div className="grid grid-cols-[minmax(240px,1.6fr)_repeat(3,minmax(145px,1fr))] border-b border-slate-200 bg-[#F7F9FC]">
              <div className="flex items-center px-7 py-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                    Compare plans
                  </p>

                  <h3 className="mt-2 text-lg font-extrabold text-[#0B1B3A]">
                    Features & benefits
                  </h3>
                </div>
              </div>

              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative flex flex-col items-center justify-center px-4 py-6 text-center ${
                    plan.popular
                      ? "bg-blue-50/80"
                      : "border-l border-slate-200"
                  }`}
                >
                  {plan.popular && (
                    <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-white">
                      <Sparkles size={10} />
                      Recommended
                    </span>
                  )}

                  <h4
                    className={`text-base font-extrabold ${
                      plan.popular ? "text-blue-700" : "text-[#0B1B3A]"
                    }`}
                  >
                    {plan.name}
                  </h4>

                  <p className="mt-1.5 text-xs text-slate-500">
                    {plan.units}
                  </p>
                </div>
              ))}
            </div>

            {comparison.map((group) => {
              const Icon = group.icon;

              return (
                <div key={group.title}>
                  <div className="grid grid-cols-[minmax(240px,1.6fr)_repeat(3,minmax(145px,1fr))] border-b border-slate-200 bg-[#FAFBFD]">
                    <div className="flex items-center gap-3 px-7 py-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                        <Icon size={17} />
                      </span>

                      <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#0B1B3A]">
                        {group.title}
                      </h4>
                    </div>

                    <div className="border-l border-slate-200 bg-blue-50/30" />
                    <div className="border-l border-slate-200 bg-blue-50/80" />
                    <div className="border-l border-slate-200 bg-blue-50/30" />
                  </div>

                  {group.rows.map(([name, starter, pro, enterprise]) => (
                    <div
                      key={name}
                      className="grid grid-cols-[minmax(240px,1.6fr)_repeat(3,minmax(145px,1fr))] border-b border-slate-100 last:border-b-0 transition-colors hover:bg-slate-50/70"
                    >
                      <div className="flex items-center px-7 py-4">
                        <span className="text-sm font-medium text-slate-600">
                          {name}
                        </span>
                      </div>

                      <div className="flex items-center justify-center border-l border-slate-100 px-3 py-3">
                        <ComparisonValue value={starter} />
                      </div>

                      <div className="flex items-center justify-center border-l border-slate-100 bg-blue-50/40 px-3 py-3">
                        <ComparisonValue value={pro} featured />
                      </div>

                      <div className="flex items-center justify-center border-l border-slate-100 px-3 py-3">
                        <ComparisonValue value={enterprise} />
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}

            <div className="grid grid-cols-[minmax(240px,1.6fr)_repeat(3,minmax(145px,1fr))] border-t border-slate-200 bg-[#F7F9FC]">
              <div className="flex items-center px-7 py-5">
                <div>
                  <p className="text-sm font-extrabold text-[#0B1B3A]">
                    Ready to get started?
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Choose the plan that fits your needs.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center border-l border-slate-200 p-3">
                <a
                  href="/register"
                  onClick={handleNavigation("/register")}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1B3A] transition hover:border-blue-500 hover:text-blue-700"
                >
                  Get started
                </a>
              </div>

              <div className="flex items-center justify-center border-l border-slate-200 bg-blue-50/80 p-3">
                <a
                  href="/register"
                  onClick={handleNavigation("/register")}
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/15 transition hover:bg-blue-700"
                >
                  Get started
                </a>
              </div>

              <div className="flex items-center justify-center border-l border-slate-200 p-3">
                <a
                  href="/contact"
                  onClick={handleNavigation("/contact")}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1B3A] transition hover:border-blue-500 hover:text-blue-700"
                >
                  Contact us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 text-center text-xs leading-6 text-slate-400">
        Enterprise arrangements are subject to individual agreement.
      </p>
    </div>
  );
}

/* PRICING PAGE */
export default function Pricing() {
  const navigate = useNavigate();

  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  /* PAGE NAVIGATION */
  const handleNavigation = (path) => (event) => {
    event.preventDefault();

    navigate(path);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="overflow-hidden bg-[#F8FAFD] text-[#0B1B3A]">
      <style>{heroAnimationStyles}</style>

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#07172E]">
        <div className="pointer-events-none absolute inset-0 bg-[#07172E]" />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />

        <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#07172E] via-[#0A2343]/90 to-[#083D60]/80" />

        <div className="pointer-events-none absolute -right-32 -top-40 h-150 w-150 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-16 -top-24 h-117.5 w-117.5 rounded-full border border-white/[0.07]" />

        <div className="pointer-events-none absolute -bottom-48 left-[25%] h-125 w-125 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute right-[10%] top-[20%] h-64 w-64 rounded-full bg-cyan-500/15 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-12 lg:py-14">

          {/* HERO CONTENT */}
          <div className="features-hero-enter relative z-10 max-w-2xl lg:-translate-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-200/20 bg-white/[0.07] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-100 backdrop-blur-md">
              <Sparkles size={15} className="text-cyan-300" />
              Straightforward pricing. Smarter management.
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[62px]">
              More control over
              <span className="mt-2 block bg-linear-to-r from-sky-300 via-cyan-300 to-cyan-200 bg-clip-text text-transparent">
                every property.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              The right tools, the right capacity and a plan that grows
              with your property portfolio. Manage your properties,
              tenants and payment records with greater clarity.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#plans"
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-extrabold text-[#0B1B3A] shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-50"
              >
                View pricing plans

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#trial"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/10"
              >
                Explore free trial
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={19} className="text-cyan-300" />
                <span className="text-xs font-semibold text-blue-100/80">
                  Secure access
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Layers3 size={19} className="text-cyan-300" />
                <span className="text-xs font-semibold text-blue-100/80">
                  Flexible plans
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Users size={19} className="text-cyan-300" />
                <span className="text-xs font-semibold text-blue-100/80">
                  Built for landlords
                </span>
              </div>
            </div>
          </div>

          {/* DASHBOARD CARD */}
          <div className="features-hero-enter-delay relative mx-auto w-full max-w-127.5 lg:ml-auto">
            <div className="pointer-events-none absolute inset-8 rounded-full bg-cyan-400/20 blur-[90px]" />

            <div className="pointer-events-none absolute -left-10 top-16 h-32 w-32 rounded-full border border-cyan-300/10" />
            <div className="pointer-events-none absolute -bottom-12 right-4 h-36 w-36 rounded-full border border-white/10" />

            <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-[#0B2442]/80 p-5 shadow-[0_35px_100px_rgba(0,0,0,0.38)] backdrop-blur-2xl sm:p-7">
              <div className="absolute left-0 right-0 top-0 h-0.5 bg-linear-to-r from-transparent via-cyan-300/80 to-transparent" />

              {/* DASHBOARD HEADER */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-200/15 bg-cyan-300/10 text-cyan-300">
                    <Building2 size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200/70">
                      PROPERTYMS
                    </p>

                    <h3 className="mt-1 text-base font-bold text-white sm:text-lg">
                      Management overview
                    </h3>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[10px] font-bold text-emerald-200 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.8)]" />
                  All organized
                </span>
              </div>

              {/* DASHBOARD INTRO */}
              <div className="mt-6">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-blue-200/60">
                      Your workspace
                    </p>

                    <h4 className="mt-1 text-lg font-bold tracking-tight text-white">
                      Everything in one place.
                    </h4>
                  </div>

                  <span className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-200/60">
                    Overview
                  </span>
                </div>

                {/* MANAGEMENT MODULES */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    {
                      label: "Properties",
                      value: "Organized",
                      detail: "Property records",
                      icon: Building2,
                    },
                    {
                      label: "Units",
                      value: "Managed",
                      detail: "Unit information",
                      icon: Home,
                    },
                    {
                      label: "Tenants",
                      value: "Connected",
                      detail: "Tenant records",
                      icon: Users,
                    },
                    {
                      label: "Payments",
                      value: "Recorded",
                      detail: "Payment records",
                      icon: Wallet,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="group rounded-xl border border-white/9 bg-white/4.5 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/25 hover:bg-white/7.5"
                      >
                        <div className="flex items-center">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-200/10 bg-cyan-300/10 text-cyan-300">
                            <Icon size={18} strokeWidth={1.8} />
                          </span>
                        </div>

                        <p className="mt-4 text-sm font-semibold text-white">
                          {item.label}
                        </p>

                        <p className="mt-1 text-xs font-medium text-cyan-200">
                          {item.value}
                        </p>

                        <p className="mt-1 text-[10px] text-blue-100/45">
                          {item.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* INSIGHT PANEL */}
              <div className="mt-4 rounded-xl border border-cyan-300/15 bg-linear-to-r from-cyan-300/10 via-blue-400/[0.07] to-white/2.5 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-200/15 bg-cyan-300/10 text-cyan-300">
                    <ChartNoAxesCombined size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">
                      Better portfolio visibility
                    </p>

                    <p className="mt-1.5 text-xs leading-5 text-blue-100/65 sm:text-sm">
                      Keep property information, tenant records and payment
                      activities organized from one central workspace.
                    </p>
                  </div>
                </div>
              </div>

              {/* DASHBOARD FOOTER */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-blue-200/45 sm:text-[10px]">
                  Designed for better management
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-200">
                  <BadgeCheck size={15} />
                  PropertyMS
                </span>
              </div>
            </div>

            {/* FLOATING DECORATIVE ICONS */}
            <div className="absolute -right-4 top-[18%] hidden h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#123B60] text-cyan-300 shadow-xl shadow-black/20 sm:flex">
              <CreditCard size={21} />
            </div>

            <div className="absolute -bottom-5 -left-4 hidden h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#123B60] text-cyan-300 shadow-xl shadow-black/20 sm:flex">
              <BadgeCheck size={22} />
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="plans" className="scroll-mt-20 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionTitle
            eyebrow="Our pricing"
            icon={CreditCard}
            title={
              <>
                Invest in a simpler
                <span className="block text-blue-600">
                  way to manage.
                </span>
              </>
            }
            description="Choose the plan that matches your property portfolio. Start with what you need today and move up as your business grows."
          />

          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
              <button
                type="button"
                aria-pressed={!yearly}
                onClick={() => setYearly(false)}
                className={`rounded-lg px-5 py-3 text-sm font-bold transition-all duration-300 ${
                  !yearly
                    ? "bg-[#0B1B3A] text-white shadow-md"
                    : "text-slate-500 hover:bg-slate-50 hover:text-blue-700"
                }`}
              >
                Monthly
              </button>

              <button
                type="button"
                aria-pressed={yearly}
                onClick={() => setYearly(true)}
                className={`flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-all duration-300 ${
                  yearly
                    ? "bg-[#0B1B3A] text-white shadow-md"
                    : "text-slate-500 hover:bg-slate-50 hover:text-blue-700"
                }`}
              >
                Annually

                <span className="rounded-md bg-emerald-100 px-2 py-1 text-[10px] font-extrabold text-emerald-700">
                  -17%
                </span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Save the equivalent of two months when you pay yearly.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
            {plans.map((plan) => (
              <PricingCard
                key={plan.name}
                plan={plan}
                yearly={yearly}
                handleNavigation={handleNavigation}
              />
            ))}
          </div>

          <p className="mt-9 text-center text-sm leading-7 text-slate-500">
            Not sure which plan to choose?{" "}
            <a
              href="/contact"
              onClick={handleNavigation("/contact")}
              className="font-bold text-blue-700 underline decoration-blue-200 underline-offset-4 hover:text-blue-900"
            >
              Talk to our team
            </a>{" "}
            and we'll help you find the right fit.
          </p>
        </div>
      </section>

      {/* PLAN COMPARISON */}
      <section className="border-y border-slate-200/70 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionTitle
            eyebrow="Plan comparison"
            icon={ChartNoAxesCombined}
            title={
              <>
                Compare the details.
                <span className="block text-blue-600">
                  Choose with confidence.
                </span>
              </>
            }
            description="A clear breakdown of the features and services available across our subscription plans."
          />

          <ComparisonTable handleNavigation={handleNavigation} />
        </div>
      </section>

      {/* FREE TRIAL */}
      <section id="trial" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[30px] bg-linear-to-br from-[#071C3B] via-[#0B3262] to-[#0A5596] p-7 shadow-[0_25px_70px_rgba(7,28,59,0.15)] sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-400/15 blur-[90px]" />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-100">
                  <Clock3 size={15} />
                  14-day free trial
                </span>

                <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Experience a better
                  <span className="block text-cyan-300">
                    way to manage.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-base leading-8 text-blue-100/85">
                  Explore the Professional plan for 14 days, become familiar
                  with its tools and decide whether it is right for your
                  property portfolio.
                </p>

                <a
                  href="/register"
                  onClick={handleNavigation("/register")}
                  className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#0B1B3A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-50"
                >
                  Start your free trial

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/8 p-6 backdrop-blur-md sm:p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                  <CalendarDays size={28} />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-white">
                  Your first 14 days
                </h3>

                <p className="mt-2 text-sm leading-6 text-blue-100/75">
                  A chance to become familiar with the Professional plan
                  before choosing a subscription.
                </p>

                <div className="mt-7 space-y-4">
                  {[
                    "Explore your property dashboard",
                    "Organize properties and units",
                    "Manage tenant and tenancy records",
                    "Explore payment tracking",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-300/15 text-cyan-300">
                        <Check size={14} />
                      </span>

                      <span className="text-sm text-white/90">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-200/70 bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12">
          <div>
            <Eyebrow icon={HelpCircle}>
              Frequently asked questions
            </Eyebrow>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1B3A] sm:text-4xl">
              Everything you need to know.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              A few answers to help you understand PropertyMS, its
              subscriptions and how to get started.
            </p>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-[#F5F8FF] p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                <Headphones size={23} />
              </div>

              <h3 className="mt-4 text-base font-extrabold text-[#0B1B3A]">
                Need a little help?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Have a question about your property portfolio or choosing
                a plan? Get in touch with our team.
              </p>

              <a
                href="/contact"
                onClick={handleNavigation("/contact")}
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
              >
                Contact support
                <MoveUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const active = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    active
                      ? "border-blue-200 bg-[#F8FAFF] shadow-[0_8px_25px_rgba(37,99,235,0.06)]"
                      : "border-slate-200 bg-white hover:border-blue-200"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => setOpenFaq(active ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-sm font-bold leading-6 text-[#0B1B3A] sm:text-base">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        active
                          ? "rotate-180 bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      active
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-slate-600 sm:px-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F8FAFD] px-5 pb-16 pt-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 rounded-[26px] bg-[#0B1B3A] px-6 py-10 text-center text-white shadow-xl shadow-slate-900/10 sm:px-10 lg:flex-row lg:text-left">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
              Take the next step
            </span>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
              Make property management feel more manageable.
            </h2>

            <p className="mt-3 text-sm leading-7 text-blue-100/75">
              Bring your property management activities together with
              PropertyMS.
            </p>
          </div>

          <a
            href="/register"
            onClick={handleNavigation("/register")}
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#0B1B3A] transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-50"
          >
            Get started today

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </section>
    </main>
  );
}