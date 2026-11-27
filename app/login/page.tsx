
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email || !password || (activeTab === "signup" && !name)) {
      setError("Please fill in all fields.");
      return;
    }

    if (activeTab === "signup") {
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }

      const users = JSON.parse(
        localStorage.getItem("ufm_users") || "{}"
      );

      if (users[email]) {
        setError("This email is already registered.");
        return;
      }

      users[email] = { name, password };
      localStorage.setItem("ufm_users", JSON.stringify(users));
      localStorage.setItem("ufm_user", email);

      router.push("/dashboard");
    } else {
      const users = JSON.parse(
        localStorage.getItem("ufm_users") || "{}"
      );

      const user = users[email];

      // Demo account
      const demoLogin =
        email === "student@gmail.com" && password === "123456";

      if (
        (user && user.password === password) ||
        demoLogin
      ) {
        localStorage.setItem("ufm_user", email);
        router.push("/dashboard");
      } else {
        setError("Invalid email or password.");
      }
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F2ED] flex items-center justify-center p-5">

     <div className="w-full max-w-[600px] bg-[#FFFDFC] border border-[#EDE3DC] rounded-[28px] shadow-[0_10px_40px_rgba(120,90,80,0.08)] p-7 sm:p-9">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-[#EBDCD7] flex items-center justify-center mb-3">
            <span className="text-3xl">🐰</span>
          </div>

          <h2 className="text-xl font-bold text-[#574641]">
            UrFocusMate
          </h2>

          <p className="text-xs text-[#A18B83] mt-1">
            Your study companion
          </p>
        </div>

        {/* Tabs */}
        <div className="flex bg-[#F7F2ED] p-1 rounded-xl mb-7">
          <button
            type="button"
            onClick={() => {
              setActiveTab("signin");
              setError("");
            }}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition ${
              activeTab === "signin"
                ? "bg-[#B1847B] text-white shadow-sm"
                : "text-[#80645D] hover:bg-white/60"
            }`}
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("signup");
              setError("");
            }}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition ${
              activeTab === "signup"
                ? "bg-[#B1847B] text-white shadow-sm"
                : "text-[#80645D] hover:bg-white/60"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Heading */}
        <div className="mb-7">
          <div className="flex items-center gap-2 text-[#A77E75] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles size={15} />
            {activeTab === "signin" ? "Welcome Back" : "Get Started"}
          </div>

          <h1 className="text-[27px] font-bold text-[#51413B]">
            {activeTab === "signin"
              ? "Welcome back!"
              : "Create your account"}
          </h1>

          <p className="text-sm text-[#9B8981] mt-2 leading-relaxed">
            {activeTab === "signin"
              ? "Sign in to continue your learning journey."
              : "Join us and make your study journey more productive."}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name - Sign Up Only */}
          {activeTab === "signup" && (
            <div>
              <label className="block text-sm font-semibold text-[#66534C] mb-2">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A68D84]"
                />

                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-[#FAF7F4] border border-[#EDE3DC] rounded-xl outline-none text-sm text-[#574641] placeholder:text-[#B6A69E] focus:border-[#B1847B] transition"
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#66534C] mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A68D84]"
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-[#FAF7F4] border border-[#EDE3DC] rounded-xl outline-none text-sm text-[#574641] placeholder:text-[#B6A69E] focus:border-[#B1847B] transition"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#66534C] mb-2">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A68D84]"
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-12 py-3.5 bg-[#FAF7F4] border border-[#EDE3DC] rounded-xl outline-none text-sm text-[#574641] placeholder:text-[#B6A69E] focus:border-[#B1847B] transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A68D84]"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-500">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#B1847B] hover:bg-[#9E7169] text-white py-3.5 rounded-xl font-semibold text-sm transition duration-200"
          >
            {activeTab === "signin" ? "Sign In" : "Create Account"}
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Switch Tab */}
        <p className="text-center text-sm text-[#9B8981] mt-6">
          {activeTab === "signin"
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() => {
              setActiveTab(activeTab === "signin" ? "signup" : "signin");
              setError("");
            }}
            className="ml-1 font-semibold text-[#A77E75] hover:text-[#80645D]"
          >
            {activeTab === "signin" ? "Sign Up" : "Sign In"}
          </button>
        </p>

        {/* Footer */}
        <div className="text-center mt-8 pt-5 border-t border-[#F0E8E2]">
          <p className="text-xs text-[#A18B83]">
            Your study journey starts here.
          </p>

          <p className="text-xs font-semibold text-[#A77E75] mt-2">
            UrFocusMate © 2026
          </p>
        </div>

      </div>
    </main>
  );
}