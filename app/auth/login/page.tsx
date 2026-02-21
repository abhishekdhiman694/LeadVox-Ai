"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { loginWithFallback } from "@/lib/login-service";
import { generateOtp } from "@/lib/otp-service";
import { setSession } from "@/lib/session-store";
import { getDashboardPath } from "@/lib/redirect";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const res = await loginWithFallback(email, password);

      if (["ADMIN", "SUPER_ADMIN"].includes(res.data.role)) {
        await generateOtp(email);
        sessionStorage.setItem("otp_email", email);
        sessionStorage.setItem("otp_role", res.data.role);
        router.push("/auth/otp");
        return;
      }

      await setSession(res.data.role);
      router.replace(getDashboardPath(res.data.role));
    } catch (err: any) {
      setError(err.message || "Invalid credentials. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        {/* Logo / Brand */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to access your admin dashboard
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm animate-shake">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value.trim())}
              className="
                mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-red-500 focus:border-red-500
                transition-all duration-200 text-gray-900 placeholder-gray-400
              "
              placeholder="admin@platform.com"
            />
          </div>

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <div className="relative mt-1">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="
                  block w-full px-4 py-3 border border-gray-300 rounded-lg
                  focus:ring-2 focus:ring-red-500 focus:border-red-500
                  transition-all duration-200 text-gray-900 placeholder-gray-400 pr-11
                "
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            onClick={() => handleLogin()}
            className="
              w-full flex justify-center items-center gap-2 py-3 px-4
              bg-red-600 text-white font-medium rounded-lg
              hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
              transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed
              shadow-sm
            "
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Footer links */}
        <div className="text-center text-sm text-gray-500 mt-6">
          <a href="#" className="text-red-600 hover:text-red-700 font-medium">
            Forgot password?
          </a>
        </div>
      </div>
    </div>
  );
}
