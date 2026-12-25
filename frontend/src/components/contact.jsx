
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Headphones,
  CalendarCheck,
  Lightbulb,
  Building2,
  ShieldCheck,
  Clock3,
  Send,
  CheckCircle2,
  ChevronDown,
  Phone,
  Sparkles,
  CircleHelp,
  MessagesSquare,
  Loader2,
  UserRound,
  AtSign,
  FileText,
  Headset,
} from "lucide-react";

import { useState } from "react";

const contactOptions = [
  {
    title: "General Enquiries",
    description:
      "Questions about PropertyMS, its features or how the platform works? We're happy to help.",
    detail: "For general questions",
    Icon: Mail,
    color: "blue",
  },
  {
    title: "Technical Support",
    description:
      "Experiencing an issue or need assistance using the platform? Let us know.",
    detail: "For platform assistance",
    Icon: Headphones,
    color: "cyan",
  },
  {
    title: "Consultations",
    description:
      "Interested in improving how you manage your properties? Let's discuss your needs.",
    detail: "For property managers",
    Icon: CalendarCheck,
    color: "blue",
  },
  {
    title: "Suggestions & Feedback",
    description:
      "Have an idea that could make PropertyMS better? Your feedback matters to us.",
    detail: "Help us improve",
    Icon: Lightbulb,
    color: "cyan",
  },
];

const enquiryTypes = [
  "General Enquiry",
  "Technical Support",
  "Consultation Request",
  "Account Assistance",
  "Feature Suggestion",
  "Other",
];

const faqs = [
  {
    question: "What is PropertyMS?",
    answer:
      "PropertyMS is a property management platform designed to help landlords and property managers organize properties, units, tenant information, tenancies and payment records.",
  },
  {
    question: "Who can use PropertyMS?",
    answer:
      "PropertyMS is designed for landlords, property managers and tenants who want a more organized way to handle property management activities.",
  },
  {
    question: "Can I request a consultation?",
    answer:
      "Yes. Select Consultation Request in the contact form and explain what you would like to discuss. The PropertyMS team can follow up using your provided contact details.",
  },
  {
    question: "How do I report a technical issue?",
    answer:
      "Choose Technical Support in the enquiry category and describe the issue you are experiencing. Include relevant details so the team can understand the problem.",
  },
];

function ContactBadge({ children, Icon = Sparkles }) {
  return (
    <span className="group inline-flex items-center gap-3 rounded-full border border-blue-100/90 bg-white/90 py-1.5 pl-1.5 pr-5 text-xs font-semibold tracking-wide text-[#0B1B3A] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_8px_22px_rgba(37,99,235,0.12)] sm:text-sm">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-600/25 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-blue-700">
        <Icon size={18} strokeWidth={2} />
      </span>
      {children}
    </span>
  );
}

function ContactOptionCard({
  title,
  description,
  detail,
  Icon,
  color,
}) {
  const isCyan = color === "cyan";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#DFE8F4] bg-linear-to-br from-white via-[#F9FBFF] to-[#F0F6FF] p-6 shadow-[0_8px_28px_rgba(15,35,70,0.045)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_20px_45px_rgba(15,45,90,0.10)] sm:p-7">
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-blue-100/70 transition-transform duration-700 group-hover:scale-125" />

      <div
        className={`relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:shadow-lg ${
          isCyan
            ? "bg-cyan-50 text-cyan-700 group-hover:bg-cyan-500 group-hover:text-white"
            : "bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white"
        }`}
      >
        <Icon size={26} strokeWidth={1.7} />
      </div>

      <div className="relative mt-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
          {detail}
        </p>

        <h3 className="mt-2 text-lg font-bold tracking-tight text-[#0B1B3A] sm:text-xl">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-600">
          {description}
        </p>
      </div>

      <div className="relative mt-auto flex items-center justify-between pt-6">
        <span className="h-1 w-10 rounded-full bg-linear-to-r from-blue-600 to-cyan-400 transition-all duration-500 group-hover:w-16" />

        <ArrowUpRight
          size={19}
          className="text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
        />
      </div>
    </article>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DFE8F4] bg-white transition-all duration-300 hover:border-blue-200">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
      >
        <span className="text-sm font-bold leading-6 text-[#0B1B3A] sm:text-base">
          {question}
        </span>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            open
              ? "rotate-180 bg-blue-600 text-white"
              : "bg-blue-50 text-blue-600"
          }`}
        >
          <ChevronDown size={19} />
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-7 text-slate-600 sm:px-6 sm:pb-6">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, icon: Icon, error, children }) {
  return (
    <div className="min-w-0">
      <label className="mb-2 block text-sm font-semibold text-[#193456]">
        {label}
      </label>

      <div
        className={`flex min-h-12 items-center gap-3 rounded-xl border bg-white px-4 transition-all duration-300 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 ${
          error ? "border-red-400" : "border-[#DCE5F0]"
        }`}
      >
        {Icon && (
          <Icon size={18} className="shrink-0 text-slate-400" />
        )}

        {children}
      </div>

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    enquiryType: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  // Smooth scrolling for internal page navigation
  const handleSmoothScroll = (event, targetId) => {
    event.preventDefault();

    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      window.history.replaceState(null, "", `#${targetId}`);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    if (status === "success") {
      setStatus("idle");
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.enquiryType) {
      newErrors.enquiryType = "Please select an enquiry category.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message =
        "Your message must contain at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setStatus("loading");

    // Frontend demonstration only.
    // Connect this section to your Express API to send real enquiries.
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setStatus("success");

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      enquiryType: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="relative isolate overflow-hidden bg-[#F8FBFF] text-[#0B1B3A]">
      <style>{`
        @keyframes contactReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes contactFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes contactIconEntrance {
          0% {
            opacity: 0;
            transform: translateY(35px) scale(0.55) rotate(-18deg);
          }
          65% {
            opacity: 1;
            transform: translateY(-7px) scale(1.08) rotate(5deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1) rotate(0deg);
          }
        }

        .contact-reveal {
          animation: contactReveal 850ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .contact-float {
          animation: contactFloat 5s ease-in-out infinite;
        }

        .contact-icon-entrance {
          opacity: 0;
          animation:
            contactIconEntrance 850ms cubic-bezier(0.22, 1, 0.36, 1) both,
            contactFloat 4s ease-in-out 1.1s infinite;
        }

        .contact-icon-delay-1 {
          animation-delay: 150ms, 1.1s;
        }

        .contact-icon-delay-2 {
          animation-delay: 350ms, 1.3s;
        }

        .contact-icon-delay-3 {
          animation-delay: 550ms, 1.5s;
        }

        .contact-icon-delay-4 {
          animation-delay: 750ms, 1.7s;
        }

        .contact-delay-1 {
          animation-delay: 150ms;
        }

        .contact-delay-2 {
          animation-delay: 300ms;
        }

        .contact-delay-3 {
          animation-delay: 450ms;
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-reveal,
          .contact-float,
          .contact-icon-entrance {
            animation: none !important;
            opacity: 1;
          }

          * {
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-48 top-48 -z-10 h-125 w-125 rounded-full bg-blue-200/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-48 top-[35%] -z-10 h-125 w-125 rounded-full bg-cyan-200/25 blur-[120px]" />

      {/* Hero section */}
      <section className="relative isolate overflow-hidden border-b border-blue-200/15 bg-[#07172E] text-white">
        <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#061326] via-[#0B1B3A] to-[#102B50]" />

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 80% 35%, rgba(37,99,235,0.25), transparent 40%), radial-gradient(ellipse at 10% 100%, rgba(8,145,178,0.15), transparent 42%)",
          }}
        />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-12 lg:py-24">
          <div className="relative z-10 contact-reveal">
            <div className="mb-7 inline-flex items-center gap-3 border-l-2 border-blue-400 pl-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-blue-300">
                PropertyMS
              </span>

              <span className="h-px w-9 bg-blue-300/50" />

              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
                We're listening
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl xl:text-[4.2rem]">
              Let's start a
              <span className="mt-2 block font-light text-blue-300">
                conversation.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Have a question, need assistance or want to explore how
              PropertyMS can support your property management? Whatever
              brings you here, we're ready to listen.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact-form"
                onClick={(event) =>
                  handleSmoothScroll(event, "contact-form")
                }
                className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl"
              >
                Send us a message
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#contact-options"
                onClick={(event) =>
                  handleSmoothScroll(event, "contact-options")
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold text-blue-100 transition-all duration-300 hover:border-blue-300/50 hover:bg-white/5"
              >
                Explore contact options
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-blue-100/65">
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-cyan-300" />
                Your information matters
              </span>

              <span className="flex items-center gap-2">
                <MessageCircle size={16} className="text-cyan-300" />
                We're here to help
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto flex min-h-72 w-full max-w-lg items-center justify-center sm:min-h-90 lg:min-h-105">
            <div className="contact-float absolute h-56 w-56 rounded-full border border-blue-200/15 bg-blue-400/4 sm:h-72 sm:w-72 lg:h-80 lg:w-80" />

            <div className="absolute h-44 w-44 rounded-full border border-cyan-200/10 sm:h-60 sm:w-60 lg:h-68 lg:w-68" />

            <div className="absolute h-64 w-64 rounded-full bg-blue-500/10 blur-3xl sm:h-80 sm:w-80" />

            <div className="relative flex h-44 w-44 items-center justify-center rounded-[38px] border border-blue-200/20 bg-linear-to-br from-[#173A66] via-[#102B50] to-[#0A203D] text-blue-200 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:h-56 sm:w-56 sm:rounded-[46px]">
              <div className="absolute inset-3 rounded-[30px] border border-white/6 sm:rounded-[38px]" />

              <MessagesSquare
                size={85}
                strokeWidth={1.1}
                className="sm:h-28 sm:w-28"
              />
            </div>

            {/* Animated email icon */}
            <div className="contact-icon-entrance contact-icon-delay-1 absolute left-[5%] top-[12%] flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-200/20 bg-[#102B50]/95 text-cyan-200 shadow-xl backdrop-blur-xl sm:left-[8%] sm:h-16 sm:w-16">
              <Mail size={25} />
            </div>

            {/* Animated support icon */}
            <div className="contact-icon-entrance contact-icon-delay-2 absolute right-[5%] top-[17%] flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200/20 bg-[#102B50]/95 text-blue-200 shadow-xl backdrop-blur-xl sm:right-[9%] sm:h-16 sm:w-16">
              <Headset size={25} />
            </div>

            {/* Animated consultation icon */}
            <div className="contact-icon-entrance contact-icon-delay-3 absolute bottom-[10%] left-[10%] flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200/20 bg-[#102B50]/95 text-blue-200 shadow-xl backdrop-blur-xl sm:bottom-[13%] sm:left-[15%] sm:h-16 sm:w-16">
              <CalendarCheck size={25} />
            </div>

            {/* Animated feedback icon */}
            <div className="contact-icon-entrance contact-icon-delay-4 absolute bottom-[13%] right-[8%] flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-200/20 bg-[#102B50]/95 text-cyan-200 shadow-xl backdrop-blur-xl sm:right-[13%] sm:h-16 sm:w-16">
              <Lightbulb size={25} />
            </div>

            <div className="absolute right-[25%] top-[3%] h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_18px_rgba(96,165,250,0.8)]" />
            <div className="absolute bottom-[5%] right-[35%] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.8)]" />
          </div>
        </div>
      </section>

      {/* Contact options */}
      <section
        id="contact-options"
        className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="max-w-3xl contact-reveal">
          <ContactBadge Icon={MessageCircle}>
            How can we help?
          </ContactBadge>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-[-0.045em] text-[#0B1B3A] sm:text-4xl lg:text-5xl">
            Whatever you need,
            <span className="block bg-linear-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              there's a way to reach us.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Choose the type of assistance you need. We'll use your enquiry
            to better understand how to help you.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {contactOptions.map((option) => (
            <ContactOptionCard key={option.title} {...option} />
          ))}
        </div>
      </section>

      {/* Main contact form */}
      <section
        id="contact-form"
        className="relative overflow-hidden border-y border-blue-100/70 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-sky-100/60 blur-[100px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-100/50 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14 lg:px-12">
          {/* Contact information */}
          <div className="contact-reveal lg:sticky lg:top-24">
            <ContactBadge Icon={Mail}>
              Get in touch
            </ContactBadge>

            <h2 className="mt-6 text-3xl font-extrabold leading-[1.15] tracking-[-0.045em] text-[#0B1B3A] sm:text-4xl lg:text-5xl">
              We'd love to
              <span className="block bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                hear from you.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Tell us what you have in mind. Whether it's a question,
              a technical concern or a consultation request, share the
              details and help us understand how we can assist.
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex items-start gap-4 rounded-2xl border border-[#E2EAF4] bg-[#F8FBFF] p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md sm:p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#0B1B3A]">
                    Tell us what you need
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Give us a little context so we can understand your enquiry.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#E2EAF4] bg-[#F8FBFF] p-4 transition-all duration-300 hover:border-cyan-200 hover:shadow-md sm:p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                  <ShieldCheck size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#0B1B3A]">
                    Your details stay important
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Provide only the information needed to respond to your message.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#E2EAF4] bg-[#F8FBFF] p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md sm:p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Building2 size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#0B1B3A]">
                    Built around property management
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    We're interested in helping you make property management simpler.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Clock3 size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#0B1B3A]">
                  We value your time
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  We aim to make every enquiry clear and straightforward.
                </p>
              </div>
            </div>
          </div>

          {/* Form card */}
          <div className="contact-reveal contact-delay-1 min-w-0 rounded-[26px] border border-[#DFE8F4] bg-linear-to-br from-white via-white to-[#F5F9FF] p-5 shadow-[0_20px_60px_rgba(15,35,70,0.09)] sm:rounded-4xl sm:p-8 lg:p-9">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-600">
                  Contact form
                </span>

                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1B3A] sm:text-3xl">
                  Send us a message
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Fill in the details below and tell us how we can help.
                </p>
              </div>

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 sm:flex">
                <Send size={23} />
              </div>
            </div>

            {status === "success" && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
              >
                <CheckCircle2 size={22} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-bold">
                    Form validated successfully!
                  </p>
                  <p className="mt-1 text-xs leading-5">
                    This is a frontend demonstration. Connect your backend
                    to deliver this message to the PropertyMS team.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField
                  label="Full name *"
                  icon={UserRound}
                  error={errors.fullName}
                >
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    className="w-full min-w-0 bg-transparent py-3 text-sm text-[#0B1B3A] outline-none placeholder:text-slate-400"
                  />
                </FormField>

                <FormField
                  label="Email address *"
                  icon={AtSign}
                  error={errors.email}
                >
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full min-w-0 bg-transparent py-3 text-sm text-[#0B1B3A] outline-none placeholder:text-slate-400"
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField label="Phone number (optional)" icon={Phone}>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+233 XX XXX XXXX"
                    autoComplete="tel"
                    className="w-full min-w-0 bg-transparent py-3 text-sm text-[#0B1B3A] outline-none placeholder:text-slate-400"
                  />
                </FormField>

                <FormField
                  label="Enquiry category *"
                  icon={CircleHelp}
                  error={errors.enquiryType}
                >
                  <select
                    name="enquiryType"
                    value={formData.enquiryType}
                    onChange={handleChange}
                    className="w-full min-w-0 appearance-none bg-transparent py-3 text-sm text-[#0B1B3A] outline-none"
                  >
                    <option value="" disabled>
                      Select a category
                    </option>

                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              <FormField
                label="Subject *"
                icon={FileText}
                error={errors.subject}
              >
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your message about?"
                  className="w-full min-w-0 bg-transparent py-3 text-sm text-[#0B1B3A] outline-none placeholder:text-slate-400"
                />
              </FormField>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#193456]">
                  Your message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  maxLength={2000}
                  placeholder="Tell us a little more about your enquiry..."
                  className={`w-full resize-y rounded-xl border bg-white px-4 py-4 text-sm leading-7 text-[#0B1B3A] outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 ${
                    errors.message
                      ? "border-red-400"
                      : "border-[#DCE5F0]"
                  }`}
                />

                <div className="mt-1.5 flex items-center justify-between gap-3">
                  {errors.message ? (
                    <p className="text-xs font-medium text-red-500">
                      {errors.message}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400">
                      Please provide enough detail to help us assist you.
                    </p>
                  )}

                  <span className="shrink-0 text-xs text-slate-400">
                    {formData.message.length}/2000
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />

                  <p className="text-xs leading-6 text-slate-600">
                    By submitting this form, you agree that the information
                    provided may be used to respond to your enquiry.
                    Please do not include passwords or sensitive account details.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-[#0B1B3A] via-blue-700 to-blue-600 px-6 py-4 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,99,235,0.20)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(37,99,235,0.28)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Send your message
                    <Send
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                Fields marked with * are required.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-[28px] bg-linear-to-r from-[#031A3D] via-[#06366D] to-[#0875E8] px-6 py-9 text-white shadow-[0_20px_55px_rgba(3,26,61,0.17)] sm:rounded-4xl sm:px-9 sm:py-11 lg:flex-row lg:items-center lg:px-12">
          <div className="pointer-events-none absolute -right-12 -top-28 h-72 w-72 rounded-full border border-blue-300/20" />
          <div className="pointer-events-none absolute -right-5 -top-20 h-64 w-64 rounded-full border border-blue-300/20" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-linear-to-l from-blue-500/10 to-transparent" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">
              <CalendarCheck size={14} />
              Let's work together
            </div>

            <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Looking for a better way to manage your properties?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
              Tell us about your property management needs. We'd be glad
              to explore how PropertyMS could support your work.
            </p>
          </div>

          <a
            href="#contact-form"
            onClick={(event) =>
              handleSmoothScroll(event, "contact-form")
            }
            className="group relative z-10 inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0B1B3A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
          >
            Request a consultation
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <div className="pointer-events-none absolute -bottom-12 -right-3 hidden h-40 w-40 items-center justify-center rounded-full border border-blue-300/20 text-blue-300/20 lg:flex">
            <Building2 size={105} strokeWidth={1.1} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-blue-100/70 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
          <div>
            <ContactBadge Icon={CircleHelp}>
              Frequently asked questions
            </ContactBadge>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-[-0.045em] text-[#0B1B3A] sm:text-4xl">
              A few things you might want to know.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Here are answers to some common questions about PropertyMS
              and getting in touch with our team.
            </p>

            <a
              href="#contact-form"
              onClick={(event) =>
                handleSmoothScroll(event, "contact-form")
              }
              className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700 transition-colors hover:text-cyan-600"
            >
              Still have a question?
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} {...faq} />
            ))}
          </div>
        </div>
      </section>

      {/* Redesigned Bottom CTA */}
      <section className="relative overflow-hidden px-5 pb-16 pt-12 sm:px-8 sm:pb-20 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-blue-200/20 bg-linear-to-br from-[#06152D] via-[#0B1B3A] to-[#103A69] shadow-[0_24px_65px_rgba(11,27,58,0.16)] sm:rounded-[36px]">

          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(37,99,235,0.22),transparent_42%),radial-gradient(ellipse_at_10%_100%,rgba(6,182,212,0.12),transparent_40%)]" />

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-blue-200/10" />
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-cyan-200/10" />
          <div className="pointer-events-none absolute -bottom-36 left-[38%] h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-10 p-7 sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12 lg:p-14">

            {/* Left content */}
            <div className="relative z-10">

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-200/20 bg-cyan-300/8 px-4 py-2">
                <span className="flex h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.8)]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200 sm:text-xs">
                  Let's connect
                </span>
              </div>

              {/* Heading */}
              <h2 className="mt-7 max-w-2xl text-3xl font-bold leading-[1.15] tracking-[-0.04em] text-white sm:text-4xl lg:text-[2.85rem]">
                Better management starts with a
                <span className="mt-1 block bg-linear-to-r from-blue-300 via-cyan-300 to-cyan-200 bg-clip-text text-transparent">
                  conversation.
                </span>
              </h2>

              {/* Description */}
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                We're building PropertyMS around people, properties and
                better everyday experiences. Whether you have a question,
                an idea or need assistance, we'd love to hear from you.
              </p>

              {/* Supporting information */}
              <div className="mt-9 grid grid-cols-1 gap-5 border-t border-white/10 pt-7 sm:grid-cols-2">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-300/15 bg-blue-400/10 text-blue-200">
                    <ShieldCheck size={19} strokeWidth={1.8} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Your trust matters
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      We value your information.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-400/10 text-cyan-200">
                    <Headset size={19} strokeWidth={1.8} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      We're here to help
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Let's discuss your needs.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right action panel */}
            <div className="relative z-10">

              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/6 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.12)] backdrop-blur-md sm:p-7">

                {/* Panel decoration */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border border-blue-200/10" />

                <div className="relative">

                  {/* Icon */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200/20 bg-linear-to-br from-blue-500/25 to-cyan-400/10 text-cyan-200 shadow-inner">
                    <MessagesSquare size={27} strokeWidth={1.5} />
                  </div>

                  <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-300">
                    Start a conversation
                  </p>

                  <h3 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    Have something in mind?
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    Get in touch with our team and let's explore how we
                    can make property management simpler.
                  </p>

                  {/* Action */}
                  <a
                    href="#contact-form"
                    onClick={(event) =>
                      handleSmoothScroll(event, "contact-form")
                    }
                    className="group mt-7 flex w-full items-center justify-between gap-3 rounded-xl bg-white px-5 py-4 text-sm font-bold text-[#0B1B3A] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
                  >
                    <span>Get in touch</span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-blue-100">
                      <ArrowRight size={18} />
                    </span>
                  </a>

                  <p className="mt-4 text-center text-[11px] font-medium text-slate-400">
                    We're always glad to hear from you.
                  </p>

                </div>
              </div>

              {/* Small decorative accent */}
              <div className="pointer-events-none absolute -bottom-4 -right-4 h-20 w-20 rounded-full border border-cyan-300/10" />

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
