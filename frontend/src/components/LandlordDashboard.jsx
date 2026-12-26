
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  DoorOpen,
  Users,
  FileText,
  Wallet,
  ChartNoAxesCombined,
  MessageSquare,
  Wrench,
  ClipboardList,
  Activity,
  Settings,
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  MoreHorizontal,
  CalendarDays,
  Clock3,
  CircleAlert,
  CheckCircle2,
  CircleDollarSign,
  TrendingUp,
  TrendingDown,
  Home,
  Eye,
  LogOut,
  UserRound,
  Sparkles,
  ShieldCheck,
  Thermometer,
  Droplets,
  Zap,
  Send,
  MapPin,
  Filter,
  Download,
  RefreshCw,
} from "lucide-react";

import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const navigationGroups = [
  {
    title: "WORKSPACE",
    items: [
      {
        label: "Overview",
        path: "/landlord/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "PROPERTY MANAGEMENT",
    items: [
      {
        label: "Properties",
        path: "/landlord/properties",
        icon: Building2,
      },
      {
        label: "Units",
        path: "/landlord/units",
        icon: DoorOpen,
      },
    ],
  },
  {
    title: "PEOPLE & TENANCY",
    items: [
      {
        label: "Tenants",
        path: "/landlord/tenants",
        icon: Users,
      },
      {
        label: "Tenancies",
        path: "/landlord/tenancies",
        icon: FileText,
      },
    ],
  },
  {
    title: "FINANCE",
    items: [
      {
        label: "Payments",
        path: "/landlord/payments",
        icon: Wallet,
      },
      {
        label: "Financial Reports",
        path: "/landlord/reports",
        icon: ChartNoAxesCombined,
      },
    ],
  },
  {
    title: "COMMUNICATION",
    items: [
      {
        label: "Messages",
        path: "/landlord/messages",
        icon: MessageSquare,
        badge: "3",
      },
      {
        label: "Complaints",
        path: "/landlord/complaints",
        icon: ClipboardList,
      },
    ],
  },
  {
    title: "PROPERTY OPERATIONS",
    items: [
      {
        label: "Maintenance",
        path: "/landlord/maintenance",
        icon: Wrench,
      },
    ],
  },
  {
    title: "SMART PROPERTY",
    items: [
      {
        label: "Live Monitoring",
        path: "/landlord/monitoring",
        icon: Activity,
      },
      {
        label: "Property Health",
        path: "/landlord/property-health",
        icon: ShieldCheck,
      },
    ],
  },
];

const properties = [
  {
    id: "PR-001",
    name: "Cedar Heights Apartments",
    address: "East Legon, Accra",
    type: "Residential",
    units: 24,
    occupied: 21,
    vacant: 3,
    collection: 92,
    status: "Good",
  },
  {
    id: "PR-002",
    name: "Palm Grove Residence",
    address: "Spintex, Accra",
    type: "Residential",
    units: 18,
    occupied: 16,
    vacant: 2,
    collection: 88,
    status: "Good",
  },
  {
    id: "PR-003",
    name: "Westpoint Business Centre",
    address: "Airport City, Accra",
    type: "Commercial",
    units: 12,
    occupied: 9,
    vacant: 3,
    collection: 75,
    status: "Attention",
  },
  {
    id: "PR-004",
    name: "Ocean View Villas",
    address: "Tema, Greater Accra",
    type: "Residential",
    units: 10,
    occupied: 10,
    vacant: 0,
    collection: 100,
    status: "Excellent",
  },
];

const payments = [
  {
    id: "PAY-1042",
    tenant: "Michael Mensah",
    property: "Cedar Heights",
    date: "24 Dec 2026",
    amount: "GH₵ 3,500",
    status: "Paid",
    initials: "MM",
  },
  {
    id: "PAY-1041",
    tenant: "Abigail Owusu",
    property: "Palm Grove",
    date: "23 Dec 2026",
    amount: "GH₵ 2,800",
    status: "Paid",
    initials: "AO",
  },
  {
    id: "PAY-1040",
    tenant: "Daniel Asare",
    property: "Westpoint Centre",
    date: "22 Dec 2026",
    amount: "GH₵ 4,200",
    status: "Pending",
    initials: "DA",
  },
  {
    id: "PAY-1039",
    tenant: "Grace Boateng",
    property: "Ocean View",
    date: "21 Dec 2026",
    amount: "GH₵ 3,000",
    status: "Paid",
    initials: "GB",
  },
];

const maintenanceTasks = [
  {
    title: "Water leakage in kitchen",
    property: "Cedar Heights · Unit A04",
    priority: "High",
    status: "In progress",
  },
  {
    title: "Air conditioning inspection",
    property: "Westpoint Centre · Unit B02",
    priority: "Medium",
    status: "Pending",
  },
  {
    title: "Electrical socket replacement",
    property: "Palm Grove · Unit C06",
    priority: "Low",
    status: "Scheduled",
  },
];

const conversations = [
  {
    name: "Michael Mensah",
    initials: "MM",
    message: "Thank you. I have received the payment confirmation.",
    time: "10 min ago",
    unread: true,
  },
  {
    name: "Abigail Owusu",
    initials: "AO",
    message: "I wanted to report an issue with the kitchen tap.",
    time: "35 min ago",
    unread: true,
  },
  {
    name: "Daniel Asare",
    initials: "DA",
    message: "When will the maintenance team be available?",
    time: "2 hours ago",
    unread: true,
  },
];

const activities = [
  {
    title: "Rent payment received",
    description: "Michael Mensah paid GH₵ 3,500.",
    time: "Today · 10:24 AM",
    icon: Wallet,
    color: "emerald",
  },
  {
    title: "New maintenance request",
    description: "A water leakage was reported at Cedar Heights.",
    time: "Today · 9:40 AM",
    icon: Wrench,
    color: "amber",
  },
  {
    title: "Tenant message received",
    description: "Abigail Owusu sent you a message.",
    time: "Today · 9:15 AM",
    icon: MessageSquare,
    color: "blue",
  },
  {
    title: "Property inspection completed",
    description: "Ocean View Villas inspection was completed.",
    time: "Yesterday · 4:30 PM",
    icon: CheckCircle2,
    color: "violet",
  },
];

const monthlyRevenue = [
  { month: "Jul", amount: 55 },
  { month: "Aug", amount: 68 },
  { month: "Sep", amount: 60 },
  { month: "Oct", amount: 78 },
  { month: "Nov", amount: 72 },
  { month: "Dec", amount: 92 },
];

function SectionHeading({ title, description, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-base font-bold tracking-tight text-[#10233F] dark:text-white sm:text-lg">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm">
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}

function Panel({ children, className = "" }) {
  return (
    <section
      className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,35,65,0.025)] dark:border-slate-800 dark:bg-[#111D30] ${className}`}
    >
      {children}
    </section>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    Good: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    Excellent: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    Attention: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400",
    "In progress": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    Scheduled: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        styles[status] ||
        "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
      }`}
    >
      {status}
    </span>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendType = "up",
  iconColor = "blue",
}) {
  const iconStyles = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    emerald:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    violet:
      "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    amber:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,35,65,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-[#111D30]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            {title}
          </p>

          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#10233F] dark:text-white sm:text-[28px]">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconStyles[iconColor]}`}
        >
          <Icon size={21} strokeWidth={1.9} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {trend && (
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold ${
              trendType === "down"
                ? "text-rose-600 dark:text-rose-400"
                : "text-emerald-600 dark:text-emerald-400"
            }`}
          >
            {trendType === "down" ? (
              <ArrowDownRight size={15} />
            ) : (
              <ArrowUpRight size={15} />
            )}
            {trend}
          </span>
        )}

        <span className="text-xs text-slate-400 dark:text-slate-500">
          {subtitle}
        </span>
      </div>
    </div>
  );
}

export default function LandlordDashboard() {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("propertyms-theme") === "dark";
  });
  const [loggingOut, setLoggingOut] = useState(false);

  // Apply the selected theme
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("propertyms-theme", isDark ? "dark" : "light");
  }, [isDark]);

  // Close menus when Escape is pressed
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
        setProfileOpen(false);
        setNotificationsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const filteredProperties = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return properties;

    return properties.filter((property) =>
      [
        property.name,
        property.address,
        property.type,
        property.id,
      ].some((value) => value.toLowerCase().includes(search))
    );
  }, [searchTerm]);

  const firstName = user?.first_name || "Landlord";
  const fullName = [user?.first_name, user?.last_name]
    .filter(Boolean)
    .join(" ") || "Property Manager";

  const initials = [user?.first_name?.[0], user?.last_name?.[0]]
    .filter(Boolean)
    .join("")
    .toUpperCase() || "PM";

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      await api.post("/logout");

      setUser(null);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      window.alert("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const notifications = [
    {
      title: "New tenant message",
      description: "Abigail Owusu sent you a message.",
      time: "10 minutes ago",
      icon: MessageSquare,
    },
    {
      title: "Payment pending",
      description: "A payment is awaiting confirmation.",
      time: "45 minutes ago",
      icon: Wallet,
    },
    {
      title: "Maintenance request",
      description: "A new issue was reported at Cedar Heights.",
      time: "2 hours ago",
      icon: Wrench,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-slate-800 dark:bg-[#0B1424] dark:text-slate-200">

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[258px] flex-col bg-[#10233F] text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-6">
          <Link
            to="/landlord/dashboard"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <Building2 size={23} className="text-[#42A5FF]" />
            </div>

            <div>
              <p className="text-[20px] font-extrabold tracking-tight">
                Property<span className="text-[#42A5FF]">MS</span>
              </p>
              <p className="text-[9px] font-semibold uppercase tracking-[0.19em] text-slate-400">
                Management workspace
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Workspace Label */}
        <div className="px-6 pb-2 pt-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Main workspace
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-5">
          {navigationGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 text-[9px] font-bold tracking-[0.15em] text-slate-500">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.path === "/landlord/dashboard";

                  return (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                        isActive
                          ? "bg-[#0785F9] text-white shadow-lg shadow-blue-950/20"
                          : "text-slate-300 hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          size={18}
                          strokeWidth={1.8}
                          className={
                            isActive
                              ? "text-white"
                              : "text-slate-400 group-hover:text-[#58AEFF]"
                          }
                        />

                        {item.label}
                      </span>

                      {item.badge && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                          {item.badge}
                        </span>
                      )}

                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar Bottom */}
        <div className="shrink-0 border-t border-white/10 p-4">
          <Link
            to="/landlord/settings"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-white/[0.07] hover:text-white"
          >
            <Settings size={18} />
            Settings
          </Link>

          <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/[0.06] p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
              {initials}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                {fullName}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Landlord account
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              title="Sign out"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-50"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="min-h-screen lg:pl-[258px]">

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-[#101B2D]/95 sm:px-6 lg:px-8">

          {/* Left */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>

            <div className="hidden min-w-0 sm:block">
              <p className="text-[11px] font-medium text-slate-400">
                Workspace / Landlord
              </p>
              <h1 className="mt-0.5 truncate text-sm font-bold text-[#10233F] dark:text-white">
                Dashboard Overview
              </h1>
            </div>

            <div className="sm:hidden">
              <p className="text-base font-extrabold text-[#10233F] dark:text-white">
                Property<span className="text-[#0785F9]">MS</span>
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Search */}
            <div className="hidden h-10 w-52 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 transition-all focus-within:border-blue-300 focus-within:bg-white dark:border-slate-700 dark:bg-slate-900 dark:focus-within:bg-slate-800 md:flex lg:w-64">
              <Search size={17} className="shrink-0 text-slate-400" />

              <input
                type="search"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400 dark:text-white"
              />

              <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400 dark:border-slate-700 dark:bg-slate-800">
                /
              </span>
            </div>

            {/* Theme */}
            <button
              type="button"
              onClick={() => setIsDark((current) => !current)}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Bell size={18} />

                <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500 dark:border-[#101B2D]" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-12 z-50 w-[320px] max-w-[90vw] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-[#172438]">
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-700">
                    <div>
                      <h3 className="text-sm font-bold text-[#10233F] dark:text-white">
                        Notifications
                      </h3>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        Recent workspace activity
                      </p>
                    </div>

                    <span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                      3 new
                    </span>
                  </div>

                  {notifications.map((notification, index) => {
                    const Icon = notification.icon;

                    return (
                      <div
                        key={index}
                        className="flex gap-3 border-b border-slate-100 px-4 py-3 last:border-0 dark:border-slate-700"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                          <Icon size={17} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-800 dark:text-white">
                            {notification.title}
                          </p>
                          <p className="mt-1 text-[11px] leading-4 text-slate-500 dark:text-slate-400">
                            {notification.description}
                          </p>
                          <p className="mt-1.5 text-[10px] text-slate-400">
                            {notification.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationsOpen(false);
                }}
                aria-expanded={profileOpen}
                className="flex items-center gap-2 rounded-xl border border-slate-200 p-1.5 pr-2.5 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8F2FF] text-xs font-bold text-[#0785F9] dark:bg-blue-500/15 dark:text-blue-400">
                  {initials}
                </div>

                <div className="hidden text-left sm:block">
                  <p className="max-w-[110px] truncate text-xs font-semibold text-[#10233F] dark:text-white">
                    {firstName}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Landlord
                  </p>
                </div>

                <ChevronDown
                  size={15}
                  className="hidden text-slate-400 sm:block"
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 z-50 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl dark:border-slate-700 dark:bg-[#172438]">
                  <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-700">
                    <p className="truncate text-xs font-semibold text-slate-800 dark:text-white">
                      {fullName}
                    </p>
                    <p className="mt-1 truncate text-[10px] text-slate-400">
                      {user?.email || "Landlord account"}
                    </p>
                  </div>

                  <Link
                    to="/landlord/account"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-xs text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <UserRound size={16} />
                    My Profile
                  </Link>

                  <Link
                    to="/landlord/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-xs text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Settings size={16} />
                    Account Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 border-t border-slate-100 px-4 py-2.5 text-left text-xs font-medium text-rose-600 hover:bg-rose-50 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-rose-500/10"
                  >
                    <LogOut size={16} />
                    {loggingOut ? "Signing out..." : "Sign out"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="mx-auto max-w-[1600px] space-y-7 p-4 sm:p-6 lg:p-8">

          {/* Welcome Section */}
          <section className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  Landlord workspace
                </p>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-[#10233F] dark:text-white sm:text-3xl">
                Welcome back, {firstName}
                <span className="ml-1">👋</span>
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
                Here is what is happening across your properties today.
                Keep track of your portfolio, finances and tenant activities
                from one place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-[#111D30] dark:text-slate-300">
                <CalendarDays size={16} className="text-slate-400" />
                26 December 2026
              </div>

              <Link
                to="/landlord/properties"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#0785F9] px-4 text-xs font-semibold text-white shadow-sm shadow-blue-500/20 transition-all hover:bg-blue-700"
              >
                <Plus size={17} />
                Add Property
              </Link>
            </div>
          </section>

          {/* Portfolio Metrics */}
          <section>
            <SectionHeading
              title="Portfolio overview"
              description="A quick summary of your property portfolio."
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard
                title="Total Properties"
                value="12"
                subtitle="Across your portfolio"
                icon={Building2}
                trend="+2 this year"
                iconColor="blue"
              />

              <MetricCard
                title="Total Units"
                value="64"
                subtitle="Registered units"
                icon={DoorOpen}
                trend="+8.3%"
                iconColor="violet"
              />

              <MetricCard
                title="Occupied Units"
                value="56"
                subtitle="87.5% occupancy rate"
                icon={Users}
                trend="+4.2%"
                iconColor="emerald"
              />

              <MetricCard
                title="Vacant Units"
                value="08"
                subtitle="Available for tenancy"
                icon={Home}
                trend="Needs attention"
                trendType="down"
                iconColor="amber"
              />
            </div>
          </section>

          {/* Financial Metrics */}
          <section>
            <SectionHeading
              title="Financial overview"
              description="Monitor rental income and outstanding payments."
              action={
                <Link
                  to="/landlord/reports"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0785F9] hover:text-blue-700"
                >
                  Financial reports
                  <ArrowUpRight size={15} />
                </Link>
              }
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard
                title="Total Rent Collected"
                value="GH₵ 48,250"
                subtitle="This month"
                icon={CircleDollarSign}
                trend="+12.5%"
                iconColor="emerald"
              />

              <MetricCard
                title="Outstanding Rent"
                value="GH₵ 8,400"
                subtitle="Awaiting payment"
                icon={Wallet}
                trend="3 tenants"
                trendType="down"
                iconColor="amber"
              />

              <MetricCard
                title="Expected Rent"
                value="GH₵ 56,650"
                subtitle="Monthly expected income"
                icon={TrendingUp}
                trend="+8.2%"
                iconColor="blue"
              />

              <MetricCard
                title="Collection Rate"
                value="85.2%"
                subtitle="Current month"
                icon={ChartNoAxesCombined}
                trend="+5.4%"
                iconColor="violet"
              />
            </div>
          </section>

          {/* Main Analytics Row */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.65fr_1fr]">

            {/* Revenue Chart */}
            <Panel>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-[#10233F] dark:text-white">
                    Rental collection
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Monthly rental collection performance
                  </p>
                </div>

                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  Last 6 months
                  <ChevronDown size={14} />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-400">
                    Total collected
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-[#10233F] dark:text-white">
                    GH₵ 48,250
                  </h3>
                </div>

                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <TrendingUp size={14} />
                  12.5%
                </span>
              </div>

              {/* Chart */}
              <div className="mt-7 flex h-[210px] items-end justify-between gap-3 border-b border-slate-100 pb-2 dark:border-slate-800 sm:gap-5">
                {monthlyRevenue.map((item) => (
                  <div
                    key={item.month}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-full w-full items-end justify-center">
                      <div
                        title={`${item.amount}% of target`}
                        className={`w-full max-w-12 rounded-t-lg transition-all duration-300 ${
                          item.month === "Dec"
                            ? "bg-[#0785F9]"
                            : "bg-blue-100 dark:bg-blue-500/20"
                        }`}
                        style={{ height: `${item.amount}%` }}
                      />
                    </div>

                    <span
                      className={`text-[10px] font-medium ${
                        item.month === "Dec"
                          ? "text-[#0785F9]"
                          : "text-slate-400"
                      }`}
                    >
                      {item.month}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#0785F9]" />
                  Current month
                  <span className="ml-3 h-2.5 w-2.5 rounded-sm bg-blue-100 dark:bg-blue-500/20" />
                  Previous months
                </div>

                <p className="text-[10px] text-slate-400">
                  Illustrative collection trend
                </p>
              </div>
            </Panel>

            {/* Attention Centre */}
            <Panel>
              <SectionHeading
                title="Requires attention"
                description="Items that may need your action."
              />

              <div className="space-y-3">
                <Link
                  to="/landlord/payments"
                  className="group flex items-center gap-3 rounded-xl border border-rose-100 bg-rose-50/60 p-3 transition-colors hover:bg-rose-50 dark:border-rose-500/20 dark:bg-rose-500/5 dark:hover:bg-rose-500/10"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                    <CircleDollarSign size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-800 dark:text-white">
                      Overdue payments
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      3 tenants have outstanding rent
                    </p>
                  </div>

                  <ChevronRight
                    size={17}
                    className="text-slate-400 transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/landlord/complaints"
                  className="group flex items-center gap-3 rounded-xl border border-amber-100 bg-amber-50/60 p-3 transition-colors hover:bg-amber-50 dark:border-amber-500/20 dark:bg-amber-500/5 dark:hover:bg-amber-500/10"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                    <ClipboardList size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-800 dark:text-white">
                      Unresolved complaints
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      4 complaints awaiting review
                    </p>
                  </div>

                  <ChevronRight
                    size={17}
                    className="text-slate-400 transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/landlord/maintenance"
                  className="group flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-3 transition-colors hover:bg-blue-50 dark:border-blue-500/20 dark:bg-blue-500/5 dark:hover:bg-blue-500/10"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Wrench size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-800 dark:text-white">
                      Pending maintenance
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      5 maintenance tasks need attention
                    </p>
                  </div>

                  <ChevronRight
                    size={17}
                    className="text-slate-400 transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/landlord/properties"
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <Building2 size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-800 dark:text-white">
                      Vacant units
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      8 units currently available
                    </p>
                  </div>

                  <ChevronRight
                    size={17}
                    className="text-slate-400 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </Panel>
          </section>

          {/* Property Portfolio */}
          <section>
            <SectionHeading
              title="Property portfolio"
              description="Review your properties, occupancy and rental performance."
              action={
                <Link
                  to="/landlord/properties"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0785F9] hover:text-blue-700"
                >
                  View all properties
                  <ArrowUpRight size={15} />
                </Link>
              }
            />

            <Panel className="!p-0">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Building2 size={18} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-white">
                      Your properties
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Portfolio performance summary
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  <Filter size={14} />
                  Filter
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/40">
                      {[
                        "PROPERTY",
                        "TYPE",
                        "UNITS",
                        "OCCUPANCY",
                        "COLLECTION",
                        "STATUS",
                        "",
                      ].map((heading) => (
                        <th
                          key={heading}
                          className="px-5 py-3 text-[9px] font-bold tracking-[0.12em] text-slate-400"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {filteredProperties.map((property) => (
                      <tr
                        key={property.id}
                        className="border-b border-slate-100 last:border-0 transition-colors hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-800/40"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                              <Building2 size={19} />
                            </div>

                            <div>
                              <p className="whitespace-nowrap text-xs font-bold text-slate-800 dark:text-white">
                                {property.name}
                              </p>
                              <p className="mt-1 flex items-center gap-1 whitespace-nowrap text-[10px] text-slate-400">
                                <MapPin size={11} />
                                {property.address}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-xs text-slate-500 dark:text-slate-400">
                          {property.type}
                        </td>

                        <td className="px-5 py-4 text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {property.units}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                              <div
                                className="h-full rounded-full bg-[#0785F9]"
                                style={{
                                  width: `${
                                    (property.occupied / property.units) * 100
                                  }%`,
                                }}
                              />
                            </div>

                            <span className="whitespace-nowrap text-[11px] font-medium text-slate-600 dark:text-slate-300">
                              {property.occupied}/{property.units}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {property.collection}%
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge status={property.status} />
                        </td>

                        <td className="px-5 py-4">
                          <Link
                            to="/landlord/properties"
                            title="View property"
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10"
                          >
                            <Eye size={16} />
                          </Link>
                        </td>
                      </tr>
                    ))}

                    {filteredProperties.length === 0 && (
                      <tr>
                        <td
                          colSpan="7"
                          className="px-5 py-10 text-center text-xs text-slate-400"
                        >
                          No properties match your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-3 dark:border-slate-800">
                <p className="text-[10px] text-slate-400">
                  Showing {filteredProperties.length} of {properties.length} sample properties
                </p>

                <Link
                  to="/landlord/properties"
                  className="text-[11px] font-semibold text-[#0785F9] hover:underline"
                >
                  Manage properties
                </Link>
              </div>
            </Panel>
          </section>

          {/* Operations Row */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

            {/* Maintenance */}
            <div>
              <SectionHeading
                title="Maintenance overview"
                description="Track repair requests and property maintenance."
                action={
                  <Link
                    to="/landlord/maintenance"
                    className="text-xs font-semibold text-[#0785F9] hover:underline"
                  >
                    View all
                  </Link>
                }
              />

              <Panel className="!p-0">
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {maintenanceTasks.map((task) => (
                    <div
                      key={task.title}
                      className="flex items-center gap-3 px-5 py-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                        <Wrench size={18} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-slate-800 dark:text-white">
                          {task.title}
                        </p>

                        <p className="mt-1 truncate text-[10px] text-slate-400">
                          {task.property}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span
                          className={`text-[9px] font-semibold ${
                            task.priority === "High"
                              ? "text-rose-600 dark:text-rose-400"
                              : task.priority === "Medium"
                              ? "text-amber-600 dark:text-amber-400"
                              : "text-slate-400"
                          }`}
                        >
                          {task.priority} priority
                        </span>

                        <StatusBadge status={task.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>

            {/* Smart Property Monitoring */}
            <div>
              <SectionHeading
                title="Smart property insights"
                description="A snapshot of connected property monitoring."
                action={
                  <Link
                    to="/landlord/monitoring"
                    className="text-xs font-semibold text-[#0785F9] hover:underline"
                  >
                    Open monitoring
                  </Link>
                }
              />

              <Panel>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                      <Activity size={20} />
                    </div>

                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-white">
                        Connected sensors
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        Sample monitoring overview
                      </p>
                    </div>
                  </div>

                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Demo status
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60">
                    <Thermometer size={17} className="text-orange-500" />
                    <p className="mt-3 text-[10px] text-slate-400">
                      Temperature
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-800 dark:text-white">
                      27°C
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60">
                    <Droplets size={17} className="text-blue-500" />
                    <p className="mt-3 text-[10px] text-slate-400">
                      Humidity
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-800 dark:text-white">
                      62%
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60">
                    <Zap size={17} className="text-amber-500" />
                    <p className="mt-3 text-[10px] text-slate-400">
                      Power
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-800 dark:text-white">
                      Normal
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3 dark:border-blue-500/20 dark:bg-blue-500/5">
                  <Sparkles
                    size={17}
                    className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
                  />

                  <div>
                    <p className="text-xs font-bold text-blue-900 dark:text-blue-300">
                      Property health assessment
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-blue-800/80 dark:text-blue-200/70">
                      AI-powered property health scores and risk assessments
                      can be displayed here when the monitoring service is connected.
                    </p>

                    <Link
                      to="/landlord/property-health"
                      className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-blue-700 hover:underline dark:text-blue-400"
                    >
                      View property health
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </Panel>
            </div>
          </section>

          {/* Payments and Communication */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.4fr_1fr]">

            {/* Recent Payments */}
            <div>
              <SectionHeading
                title="Recent payments"
                description="The latest rental payment activities."
                action={
                  <Link
                    to="/landlord/payments"
                    className="text-xs font-semibold text-[#0785F9] hover:underline"
                  >
                    All payments
                  </Link>
                }
              />

              <Panel className="!p-0">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[580px] text-left">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/40">
                        {["TENANT", "DATE", "AMOUNT", "STATUS"].map(
                          (heading) => (
                            <th
                              key={heading}
                              className="px-5 py-3 text-[9px] font-bold tracking-[0.12em] text-slate-400"
                            >
                              {heading}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>

                    <tbody>
                      {payments.map((payment) => (
                        <tr
                          key={payment.id}
                          className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-800/40"
                        >
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-2.5">
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                                {payment.initials}
                              </div>

                              <div>
                                <p className="whitespace-nowrap text-xs font-semibold text-slate-800 dark:text-white">
                                  {payment.tenant}
                                </p>
                                <p className="mt-0.5 text-[10px] text-slate-400">
                                  {payment.property}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 text-[11px] text-slate-500 dark:text-slate-400">
                            {payment.date}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                            {payment.amount}
                          </td>

                          <td className="px-5 py-3.5">
                            <StatusBadge status={payment.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="border-t border-slate-100 px-5 py-3 dark:border-slate-800">
                  <Link
                    to="/landlord/payments"
                    className="text-[11px] font-semibold text-[#0785F9] hover:underline"
                  >
                    Manage rental payments
                  </Link>
                </div>
              </Panel>
            </div>

            {/* Communication Centre */}
            <div>
              <SectionHeading
                title="Communication centre"
                description="Stay connected with your tenants."
                action={
                  <Link
                    to="/landlord/messages"
                    className="text-xs font-semibold text-[#0785F9] hover:underline"
                  >
                    Open messages
                  </Link>
                }
              />

              <Panel className="!p-0">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-white">
                      Recent conversations
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Tenant messages and updates
                    </p>
                  </div>

                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    3 unread
                  </span>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {conversations.map((conversation) => (
                    <Link
                      key={conversation.name}
                      to="/landlord/messages"
                      className="flex items-center gap-3 px-5 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    >
                      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                        {conversation.initials}

                        {conversation.unread && (
                          <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#0785F9] dark:border-[#111D30]" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-xs font-bold text-slate-800 dark:text-white">
                            {conversation.name}
                          </p>

                          <span className="shrink-0 text-[9px] text-slate-400">
                            {conversation.time}
                          </span>
                        </div>

                        <p className="mt-1 truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {conversation.message}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="border-t border-slate-100 p-4 dark:border-slate-800">
                  <Link
                    to="/landlord/messages"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0785F9] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <Send size={15} />
                    Open communication centre
                  </Link>
                </div>
              </Panel>
            </div>
          </section>

          {/* Recent Activity */}
          <section>
            <SectionHeading
              title="Recent activity"
              description="A timeline of important events across your properties."
              action={
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-[#0785F9] dark:text-slate-400"
                >
                  <RefreshCw size={14} />
                  Refresh
                </button>
              }
            />

            <Panel>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {activities.map((activity, index) => {
                  const Icon = activity.icon;

                  const colorStyles = {
                    emerald:
                      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
                    amber:
                      "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
                    blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
                    violet:
                      "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
                  };

                  return (
                    <div key={index} className="flex items-start gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colorStyles[activity.color]}`}
                      >
                        <Icon size={18} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-800 dark:text-white">
                          {activity.title}
                        </p>

                        <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                          {activity.description}
                        </p>

                        <p className="mt-1.5 flex items-center gap-1 text-[10px] text-slate-400">
                          <Clock3 size={11} />
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Panel>
          </section>

          {/* Quick Actions */}
          <section className="pb-5">
            <SectionHeading
              title="Quick actions"
              description="Get to common property management tasks faster."
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
              {[
                {
                  title: "Add property",
                  description: "Register a new property",
                  icon: Building2,
                  path: "/landlord/properties",
                },
                {
                  title: "Add tenant",
                  description: "Manage your tenants",
                  icon: Users,
                  path: "/landlord/tenants",
                },
                {
                  title: "Record payment",
                  description: "Manage rent payments",
                  icon: Wallet,
                  path: "/landlord/payments",
                },
                {
                  title: "Maintenance",
                  description: "Review repair requests",
                  icon: Wrench,
                  path: "/landlord/maintenance",
                },
                {
                  title: "View reports",
                  description: "Review financial insights",
                  icon: ChartNoAxesCombined,
                  path: "/landlord/reports",
                },
              ].map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    key={action.title}
                    to={action.path}
                    className="group rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md dark:border-slate-800 dark:bg-[#111D30] dark:hover:border-blue-500/30"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0785F9] transition-colors group-hover:bg-[#0785F9] group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400">
                      <Icon size={19} />
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-1">
                      <p className="text-xs font-bold text-slate-800 dark:text-white">
                        {action.title}
                      </p>

                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0785F9]"
                      />
                    </div>

                    <p className="mt-1 text-[10px] leading-4 text-slate-400">
                      {action.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
