import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowRight,
    UserRound,
    Mail,
    Phone,
    LockKeyhole,
    Eye,
    EyeOff,
    ShieldCheck,
    CheckCircle2,
    CircleHelp,
    Building2,
    House,
    Users,
    Wallet,
    Sparkles,
    Loader2,
    Check,
    ChevronDown,
} from "lucide-react";

import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function RegisterPage() {
    const navigate = useNavigate();
    const { refreshUser } = useAuth();

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        user_role: "",
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "phone") {
            // Allow digits only and prevent more than 10 digits
            if (!/^\d*$/.test(value)) {
                setError("Phone number must contain digits only.");
                return;
            }

            if (value.length > 10) {
                setError("Phone number cannot be more than 10 digits.");
                return;
            }
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError("");
    };

    // Password requirements
    const passwordChecks = [
        {
            label: "At least 8 characters",
            valid: formData.password.length >= 8,
        },
        {
            label: "Contains an uppercase letter",
            valid: /[A-Z]/.test(formData.password),
        },
        {
            label: "Contains a number",
            valid: /[0-9]/.test(formData.password),
        },
    ];

    // Submit registration to backend
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setError("");

        const {
            first_name,
            last_name,
            email,
            phone,
            user_role,
            password,
            confirmPassword,
        } = formData;

        // Required fields
        if (
            !first_name.trim() ||
            !last_name.trim() ||
            !email.trim() ||
            !phone.trim() ||
            !user_role ||
            !password ||
            !confirmPassword
        ) {
            setError("Please complete all the required fields.");
            return;
        }

        // Name validation
        if (first_name.trim().length < 2 || last_name.trim().length < 2) {
            setError("First name and last name must contain at least 2 characters.");
            return;
        }

        // Phone validation
        if (!/^\d{10}$/.test(phone)) {
            setError("Phone number must contain exactly 10 digits.");
            return;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        // Restrict public registration to allowed roles
        const allowedRoles = ["landlord", "tenant"];

        if (!allowedRoles.includes(user_role)) {
            setError("Invalid account category selected.");
            return;
        }

        // Password validation
        if (password.length < 8) {
            setError("Your password must contain at least 8 characters.");
            return;
        }

        if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
            setError(
                "Your password must contain an uppercase letter and a number."
            );
            return;
        }

        // Confirm password
        if (password !== confirmPassword) {
            setError("Your passwords do not match.");
            return;
        }

        let accountCreated = false;

        try {
            setLoading(true);

            // Only send the fields required by the backend.
            // confirmPassword is not needed by the database.
            const registrationData = {
                first_name: first_name.trim(),
                last_name: last_name.trim(),
                email: email.trim().toLowerCase(),
                phone: phone.trim(),
                user_role,
                user_password: password,
            };

            // Send registration request to backend
            const response = await api.post(
                "/register",
                registrationData
            );

            // Check that registration was successful
            if (response.status === 201) {
                accountCreated = true;

                // Refresh AuthContext using the new HttpOnly-cookie session.
                const user = await refreshUser();

                if (!user) {
                    setError(
                        "Your account was created, but we couldn't verify your login session. Please sign in."
                    );
                    return;
                }

                // Send each account type to its own dashboard.
                const dashboardRoutes = {
                    landlord: "/landlord/dashboard",
                    tenant: "/tenant/dashboard",
                    admin: "/admin/dashboard",
                };

                const dashboardPath = dashboardRoutes[user?.user_role];

                if (!dashboardPath) {
                    setError(
                        "Your account was created, but its account type could not be identified. Please sign in or contact support."
                    );
                    return;
                }

                navigate(dashboardPath, { replace: true });
            }

        } catch (err) {
            // If registration succeeded but session verification failed,
            // the account already exists. Do not report that registration failed.
            if (accountCreated) {
                setError(
                    "Your account was created, but we couldn't verify your login session. Please sign in."
                );

            // Handle errors returned by the registration request
            } else if (err.response) {
                const status = err.response.status;
                const serverMessage = err.response.data?.message;

                if (status === 400) {
                    setError(
                        serverMessage ||
                        "Please check the information you entered."
                    );
                } else if (status === 409) {
                    setError(
                        serverMessage ||
                        "An account with these details already exists."
                    );
                } else if (status === 429) {
                    setError(
                        "Too many registration attempts. Please try again later."
                    );
                } else if (status >= 500) {
                    setError(
                        "A server error occurred. Please try again later."
                    );
                } else {
                    setError(
                        serverMessage ||
                        "Registration failed. Please try again."
                    );
                }

            } else if (err.code === "ECONNABORTED") {
                setError("The request took too long. Please try again.");

            } else if (err.request) {
                setError(
                    "Unable to reach the server. Please check your connection."
                );

            } else {
                setError(
                    "Unable to create your account. Please try again."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "h-13 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-[#0B1B3A] shadow-sm shadow-slate-900/[0.02] outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

    const labelClass =
        "mb-2 block text-sm font-semibold text-slate-700";

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#F5F8FC] px-4 py-6 sm:px-6 sm:py-8 lg:px-10">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-200/30 blur-3xl" />

            <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl items-center justify-center sm:min-h-[calc(100vh-4rem)]">

                <div className="grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_25px_80px_rgba(11,27,58,0.10)] sm:rounded-3xl lg:grid-cols-2">

                    {/* LEFT BRAND PANEL */}
                    <section className="relative hidden flex-col justify-between overflow-hidden bg-[#0B1B3A] p-10 text-white lg:flex xl:p-14">

                        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
                        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
                        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
                        <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 via-transparent to-sky-400/10" />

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
                                    Everything you need.
                                    <span className="mt-2 block bg-linear-to-r from-blue-300 to-sky-300 bg-clip-text text-transparent">
                                        All in one place.
                                    </span>
                                </h1>

                                <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
                                    Create your account and experience a simpler way to
                                    manage properties, organize tenants and keep track
                                    of your property operations.
                                </p>
                            </div>
                        </div>

                        {/* Feature Preview */}
                        <div className="relative z-10">
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md">

                                <div className="mb-5 flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            Your workspace starts here
                                        </p>
                                        <p className="mt-1 text-xs text-slate-300">
                                            Manage everything with confidence
                                        </p>
                                    </div>

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-300/15 text-sky-300">
                                        <House size={20} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-3">
                                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                                        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-400/15 text-blue-300">
                                            <Building2 size={18} />
                                        </div>
                                        <p className="text-xs text-slate-300">Properties</p>
                                        <p className="mt-1 text-sm font-semibold text-white">
                                            Organized
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                                        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-sky-400/15 text-sky-300">
                                            <Users size={18} />
                                        </div>
                                        <p className="text-xs text-slate-300">Tenants</p>
                                        <p className="mt-1 text-sm font-semibold text-white">
                                            Connected
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                                        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                                            <Wallet size={18} />
                                        </div>
                                        <p className="text-xs text-slate-300">Payments</p>
                                        <p className="mt-1 text-sm font-semibold text-white">
                                            Tracked
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                                        <ShieldCheck size={19} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            Your account, your workspace
                                        </p>
                                        <p className="mt-0.5 text-xs text-slate-300">
                                            A more organized property experience.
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

                                <span>Designed for simpler property management</span>
                            </div>
                        </div>

                        {/* Bottom Text */}
                        <div className="relative z-10 mt-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-slate-400">
                            <span>PropertyMS © {new Date().getFullYear()}</span>
                            <span className="flex items-center gap-2">
                                <ShieldCheck size={14} />
                                Secure account registration
                            </span>
                        </div>
                    </section>

                    {/* RIGHT REGISTER PANEL */}
                    <section className="flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-14 xl:px-16">

                        {/* Mobile Header */}
                        <div className="mb-9 flex items-center justify-between lg:hidden">
                            <Link to="/" className="flex items-center gap-2.5">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1B3A] text-sky-300">
                                    <House size={22} />
                                </div>

                                <span className="text-lg font-bold tracking-tight text-[#0B1B3A]">
                                    My Workspace
                                </span>
                            </Link>

                            <Link
                                to="/"
                                className="text-sm font-medium text-slate-500 transition-colors hover:text-blue-600"
                            >
                                Home
                            </Link>
                        </div>

                        <div className="mx-auto w-full max-w-110">

                            {/* Registration Heading */}
                            <div className="mb-7">
                                <div className="mb-6 flex items-center gap-2.5">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1B3A] text-sky-300">
                                        <UserRound size={18} />
                                    </div>

                                    <span className="text-sm font-bold uppercase tracking-[0.13em] text-slate-500">
                                        Join PropertyMS
                                    </span>
                                </div>

                                <p className="mb-2 text-base font-semibold text-blue-600">
                                    Get started today
                                </p>

                                <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0B1B3A] sm:text-[36px]">
                                    Create your account
                                </h2>

                                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                                    Join PropertyMS and take control of your property
                                    management experience.
                                </p>
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div
                                    role="alert"
                                    className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm leading-5 text-red-700"
                                >
                                    <CircleHelp size={18} className="mt-0.5 shrink-0" />
                                    <p>{error}</p>
                                </div>
                            )}

                            {/* Registration Form */}
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-5"
                                noValidate
                            >

                                {/* Name Fields */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="first_name" className={labelClass}>
                                            First name <span className="text-red-500">*</span>
                                        </label>

                                        <div className="group relative">
                                            <UserRound
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                                            />

                                            <input
                                                id="first_name"
                                                name="first_name"
                                                type="text"
                                                autoComplete="given-name"
                                                placeholder="John"
                                                value={formData.first_name}
                                                onChange={handleChange}
                                                className={inputClass}
                                                maxLength={50}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="last_name" className={labelClass}>
                                            Last name <span className="text-red-500">*</span>
                                        </label>

                                        <div className="group relative">
                                            <UserRound
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                                            />

                                            <input
                                                id="last_name"
                                                name="last_name"
                                                type="text"
                                                autoComplete="family-name"
                                                placeholder="Doe"
                                                value={formData.last_name}
                                                onChange={handleChange}
                                                className={inputClass}
                                                maxLength={50}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className={labelClass}>
                                        Email address <span className="text-red-500">*</span>
                                    </label>

                                    <div className="group relative">
                                        <Mail
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                                        />

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            autoCapitalize="none"
                                            spellCheck="false"
                                            placeholder="you@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={inputClass}
                                            maxLength={254}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label htmlFor="phone" className={labelClass}>
                                        Phone number <span className="text-red-500">*</span>
                                    </label>

                                    <div className="group relative">
                                        <Phone
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                                        />

                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            inputMode="numeric"
                                            autoComplete="tel-national"
                                            placeholder="0241234567"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            maxLength={10}
                                            pattern="[0-9]{10}"
                                            title="Enter exactly 10 digits."
                                            className={`${inputClass} ${
                                                formData.phone.length > 0 &&
                                                formData.phone.length !== 10
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                                                    : ""
                                            }`}
                                            required
                                        />
                                    </div>

                                    <p
                                        className={`mt-2 text-xs ${
                                            formData.phone.length === 10
                                                ? "text-emerald-600"
                                                : "text-slate-500"
                                        }`}
                                    >
                                        {formData.phone.length === 10
                                            ? "Phone number has 10 digits."
                                            : `${formData.phone.length}/10 digits entered. Enter exactly 10 digits.`}
                                    </p>
                                </div>

                                {/* Account Category */}
                                <div>
                                    <label htmlFor="user_role" className={labelClass}>
                                        Register as <span className="text-red-500">*</span>
                                    </label>

                                    <div className="group relative">
                                        <Users
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                                        />

                                        <select
                                            id="user_role"
                                            name="user_role"
                                            value={formData.user_role}
                                            onChange={handleChange}
                                            required
                                            className="h-13 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-11 pr-11 text-sm text-[#0B1B3A] shadow-sm shadow-slate-900/2 outline-none transition-all hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        >
                                            <option value="" disabled>
                                                Select your account category
                                            </option>
                                            <option value="landlord">Landlord</option>
                                            <option value="tenant">Tenant</option>
                                        </select>

                                        <ChevronDown
                                            size={18}
                                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                    </div>

                                    <p className="mt-2 text-xs leading-5 text-slate-500">
                                        Choose the account type that best describes how you
                                        will use PropertyMS.
                                    </p>
                                </div>

                                {/* Password */}
                                <div>
                                    <label htmlFor="password" className={labelClass}>
                                        Password <span className="text-red-500">*</span>
                                    </label>

                                    <div className="group relative">
                                        <LockKeyhole
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                                        />

                                        <input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            autoComplete="new-password"
                                            placeholder="Create a strong password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            className="h-13 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-12 text-sm text-[#0B1B3A] shadow-sm shadow-slate-900/2 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                            maxLength={72}
                                            required
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-blue-600"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>

                                    {/* Password Guidance */}
                                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                        {passwordChecks.map((check) => (
                                            <div
                                                key={check.label}
                                                className={`flex items-center gap-2 text-xs ${
                                                    check.valid
                                                        ? "text-emerald-600"
                                                        : "text-slate-400"
                                                }`}
                                            >
                                                <Check
                                                    size={14}
                                                    className={check.valid ? "text-emerald-600" : "text-slate-300"}
                                                />
                                                {check.label}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <label htmlFor="confirmPassword" className={labelClass}>
                                        Confirm password <span className="text-red-500">*</span>
                                    </label>

                                    <div className="group relative">
                                        <LockKeyhole
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                                        />

                                        <input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            autoComplete="new-password"
                                            placeholder="Enter your password again"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            className="h-13 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-12 text-sm text-[#0B1B3A] shadow-sm shadow-slate-900/2 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                            maxLength={72}
                                            required
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowConfirmPassword(!showConfirmPassword)
                                            }
                                            aria-label={
                                                showConfirmPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-blue-600"
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff size={18} />
                                            ) : (
                                                <Eye size={18} />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Security Note */}
                                <div className="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 px-3.5 py-3">
                                    <ShieldCheck
                                        size={18}
                                        className="mt-0.5 shrink-0 text-blue-600"
                                    />
                                    <p className="text-xs leading-5 text-slate-600">
                                        Your account details are used to set up your
                                        PropertyMS workspace. Keep your password private.
                                    </p>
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
                                            Creating your account...
                                        </>
                                    ) : (
                                        <>
                                            Create your account
                                            <ArrowRight
                                                size={18}
                                                className="transition-transform duration-300 group-hover:translate-x-1"
                                            />
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* Sign In Section */}
                            <div className="mt-7 border-t border-slate-200 pt-6">
                                <div className="flex flex-wrap items-center justify-center gap-1.5 text-sm">
                                    <span className="text-slate-500">
                                        Already have an account?
                                    </span>

                                    <Link
                                        to="/login"
                                        className="inline-flex items-center gap-1 font-semibold text-blue-600 transition-colors hover:text-blue-800"
                                    >
                                        Sign in
                                        <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>

                            {/* Support */}
                            <div className="mt-7 flex flex-col items-center gap-2 border-t border-slate-100 pt-5 text-center">
                                <p className="text-xs text-slate-400">
                                    Need help creating your account?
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
                        <div className="mt-9 border-t border-slate-100 pt-5 text-center text-xs text-slate-400 lg:hidden">
                            © {new Date().getFullYear()} PropertyMS. All rights reserved.
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}