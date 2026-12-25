
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  House,
  Loader2,
  CircleHelp,
  UserRound,
} from "lucide-react";

import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const navigate = useNavigate();

  // Access the shared authentication function
  const { refreshUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    // 1. Validate required fields
    if (!email.trim() || password.length === 0) {
      setError("Please enter your email address and password.");
      return;
    }

    // 2. Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      // 3. Prepare login data
      const loginData = {
        email: email.trim().toLowerCase(),
        user_password: password,
        remember_me: rememberMe,
      };

      // 4. Send login credentials to backend
      const response = await api.post("/login", loginData);

      // 5. Confirm successful login
      if (response.status === 200) {

        // 6. Refresh shared authentication state
        // This also retrieves the currently logged-in user's details
        const user = await refreshUser();

        // 7. Confirm that the user's session was verified
        if (!user) {
          setError(
            "Your login was successful, but we couldn't verify your session. Please try again."
          );
          return;
        }

        // 8. Determine the appropriate dashboard
        const dashboardRoutes = {
          landlord: "/landlord/dashboard",
          tenant: "/tenant/dashboard",
          admin: "/admin/dashboard",
        };

        const dashboardPath = dashboardRoutes[user?.user_role];

        // 9. Check whether the user's role is supported
        if (!dashboardPath) {
          setError(
            "Your account role could not be identified. Please contact support."
          );
          return;
        }

        // 10. Redirect according to the user's role
        navigate(dashboardPath, { replace: true });
      }

    } catch (err) {

      if (err.response) {
        const status = err.response.status;
        const serverMessage = err.response.data?.message;

        if (status === 400) {
          setError(serverMessage || "Please check your login details.");
        } else if (status === 401) {
          setError(serverMessage || "Invalid email or password.");
        } else if (status === 403) {
          setError("You do not have permission to access this account.");
        } else if (status === 429) {
          setError("Too many login attempts. Please try again later.");
        } else if (status >= 500) {
          setError("A server error occurred. Please try again later.");
        } else {
          setError(serverMessage || "Unable to sign in. Please try again.");
        }

      } else if (err.code === "ECONNABORTED") {
        setError("The request took too long. Please try again.");

      } else if (err.request) {
        setError("Unable to reach the server. Please check your connection.");

      } else {
        setError("Unable to sign in. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F5F8FC] px-4 py-6 sm:px-6 sm:py-8 lg:px-10">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl"></div>
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-200/30 blur-3xl"></div>

      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl items-center justify-center sm:min-h-[calc(100vh-4rem)]">

        <div className="grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_25px_80px_rgba(11,27,58,0.10)] sm:rounded-3xl lg:min-h-170 lg:grid-cols-2">

          {/* LEFT BRAND PANEL */}
          <section className="relative hidden flex-col justify-between overflow-hidden bg-[#0B1B3A] p-10 text-white lg:flex xl:p-14">

            {/* Decorative Background */}
            <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10"></div>
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10"></div>
            <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"></div>
            <div className="absolute right-0 top-0 h-full w-full bg-linear-to-br from-blue-500/10 via-transparent to-sky-400/10"></div>

            {/* Brand */}
            <div className="relative z-10">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                  <Building2 size={27} className="text-sky-300" />
                </div>

                <span className="text-2xl font-extrabold tracking-tight">
                  Property
                  <span className="bg-linear-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
                    MS
                  </span>
                </span>
              </Link>

              <div className="mt-20 max-w-lg">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 text-sm font-medium text-sky-200">
                  <Sparkles size={15} />
                  Your property management workspace
                </div>

                <h1 className="text-4xl font-bold leading-[1.2] tracking-tight xl:text-5xl">
                  Manage properties.
                  <span className="mt-2 block bg-linear-to-r from-blue-300 to-sky-300 bg-clip-text text-transparent">
                    Build better experiences.
                  </span>
                </h1>

                <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
                  Take control of your properties, keep track of tenants,
                  monitor payments and manage your property operations
                  from one convenient place.
                </p>
              </div>
            </div>

            {/* Dashboard Preview */}
            <div className="relative z-10 mt-14">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md">

                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Your workspace
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      Everything organized in one place
                    </p>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-300/15 text-sky-300">
                    <House size={19} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/15 text-blue-300">
                      <Building2 size={17} />
                    </div>
                    <p className="text-xs text-slate-300">Properties</p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Manage
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-sky-400/15 text-sky-300">
                      <Users size={17} />
                    </div>
                    <p className="text-xs text-slate-300">Tenants</p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Organize
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                      <Wallet size={17} />
                    </div>
                    <p className="text-xs text-slate-300">Payments</p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Monitor
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <ShieldCheck size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Everything in one place
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      A more organized way to manage your properties.
                    </p>
                  </div>

                  <CheckCircle2
                    size={18}
                    className="ml-auto shrink-0 text-emerald-300"
                  />
                </div>
              </div>

              <div className="mt-7 flex items-center gap-3 text-sm text-slate-300">
                <div className="flex -space-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B1B3A] bg-blue-500 text-xs font-bold">
                    P
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B1B3A] bg-sky-500 text-xs font-bold">
                    M
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B1B3A] bg-indigo-500 text-xs font-bold">
                    S
                  </div>
                </div>

                <span>
                  Designed for simpler property management
                </span>
              </div>
            </div>

            {/* Bottom Text */}
            <div className="relative z-10 mt-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-slate-400">
              <span>PropertyMS © {new Date().getFullYear()}</span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={14} />
                Secure workspace access
              </span>
            </div>
          </section>

          {/* RIGHT LOGIN PANEL */}
          <section className="flex flex-col justify-start px-5 py-8 sm:px-10 sm:py-12 lg:justify-start lg:px-14 lg:pt-10 xl:px-16">

            {/* Mobile Brand */}
            <div className="mb-12 flex items-center justify-between lg:hidden">

              <Link to="/" className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-[#0B1B3A] shadow-sm">
                  <UserRound size={23} strokeWidth={1.8} />
                </div>

                <div>
                  <span className="block text-base font-bold tracking-tight text-[#0B1B3A]">
                    My Workspace
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium tracking-wide text-slate-400">
                    Your property, simplified.
                  </span>
                </div>
              </Link>

              <Link
                to="/"
                className="text-sm font-medium text-slate-500 transition-colors hover:text-blue-600"
              >
                Home
              </Link>
            </div>

            <div className="mx-auto w-full max-w-105">

              {/* Login Heading */}
              <div className="mb-9">

                <div className="mb-7 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1B3A] text-sky-300">
                    <KeyRound size={18} />
                  </div>

                  <span className="text-sm font-bold uppercase tracking-[0.13em] text-slate-500">
                    PropertyMS Account
                  </span>
                </div>

                <p className="mb-2 text-base font-semibold text-blue-600 sm:text-lg">
                  Welcome back
                </p>

                <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0B1B3A] sm:text-[34px]">
                  Sign in to your account
                </h2>

                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                  Enter your account details to access your property
                  management workspace.
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  id="login-error"
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm leading-5 text-red-700"
                >
                  <CircleHelp size={18} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {/* Login Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                noValidate
              >

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2.5 block text-sm font-semibold text-slate-700"
                  >
                    Email address
                  </label>

                  <div className="group relative">
                    <Mail
                      size={19}
                      strokeWidth={1.8}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck="false"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      aria-describedby={error ? "login-error" : undefined}
                      className="h-13.5 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-[14px] text-[#0B1B3A] shadow-sm shadow-slate-900/2 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-3">
                    <label
                      htmlFor="password"
                      className="block text-sm font-semibold text-slate-700"
                    >
                      Password
                    </label>

                    <Link
                      to="/forgot-password"
                      className="text-xs font-semibold text-blue-600 transition-colors hover:text-blue-800"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <div className="group relative">
                    <LockKeyhole
                      size={19}
                      strokeWidth={1.8}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                    />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      aria-describedby={error ? "login-error" : undefined}
                      className="h-13.5 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-12 text-[14px] text-[#0B1B3A] shadow-sm shadow-slate-900/2 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4.25 w-4.25 cursor-pointer rounded border-slate-300 accent-blue-600"
                    />
                    Remember me
                  </label>

                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <ShieldCheck size={15} className="text-emerald-600" />
                    Secure connection
                  </span>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-13.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#0B1B3A] px-5 text-sm font-semibold text-white shadow-lg shadow-[#0B1B3A]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl hover:shadow-blue-900/15 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <Loader2 size={19} className="animate-spin" />
                      Signing you in...
                    </>
                  ) : (
                    <>
                      Sign in to your account
                      <ArrowRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

              </form>

              {/* Registration Section */}
              <div className="mt-9 border-t border-slate-200 pt-6">

                <div className="flex items-center justify-between gap-2 sm:gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0B1B3A]">
                      New to PropertyMS?
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Create an account to get started.
                    </p>
                  </div>

                  <Link
                    to="/register"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0B1B3A] transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 sm:px-4"
                  >
                    Create account
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              {/* Support Section */}
              <div className="mt-8 flex flex-col items-center gap-2 border-t border-slate-100 pt-6 text-center">
                <p className="text-xs text-slate-400">
                  Having trouble accessing your account?
                </p>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-blue-600"
                >
                  Contact our support team
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Mobile Footer */}
            <div className="mt-10 border-t border-slate-100 pt-5 text-center text-xs text-slate-400 lg:hidden">
              © {new Date().getFullYear()} PropertyMS. All rights reserved.
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
