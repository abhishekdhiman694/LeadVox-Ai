"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { setSession } from "@/lib/session-store";
import { getDashboardPath } from "@/lib/redirect";
import { Loader2, ArrowLeft } from "lucide-react";

export default function OtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const storedRole = sessionStorage.getItem("otp_role");
    const storedEmail = sessionStorage.getItem("otp_email");

    if (!storedRole || !storedEmail) {
      router.replace("/auth/login");
      return;
    }

    setRole(storedRole);
  }, [router]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    } else if (e.key === "Paste") {
      e.preventDefault();
      navigator.clipboard.readText().then((text) => {
        const digits = text.replace(/\D/g, "").slice(0, 6);
        const newOtp = [...otp];

        digits.split("").forEach((d, i) => {
          if (index + i < 6) newOtp[index + i] = d;
        });

        setOtp(newOtp);

        const nextFocus = Math.min(index + digits.length, 5);
        inputRefs.current[nextFocus]?.focus();
      });
    }
  };

  const handleVerify = async () => {
    const otpValue = otp.join("");

    if (otpValue.length !== 6) {
      setError("Please enter a 6-digit OTP");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      if (!role) throw new Error("Session expired. Please login again.");

      // TODO: Replace with real API call
      const isValid = otpValue === "123456";

      if (!isValid) {
        setError("Invalid OTP. Please try again.");
        return;
      }

      await setSession(role);
      sessionStorage.removeItem("otp_email");
      sessionStorage.removeItem("otp_role");

      router.replace(getDashboardPath(role as any));
    } catch (err: any) {
      setError(err.message || "Verification failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!role) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold">Verify Your Email</h1>
          <p className="text-sm text-gray-600">
            We sent a 6-digit code to your email
          </p>
        </div>

        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex justify-center gap-3 my-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onFocus={(e) => e.target.select()}
              className="
                w-12 h-14 text-center text-2xl font-bold border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none
                transition-all duration-200 bg-white
              "
              autoComplete="one-time-code"
            />
          ))}
        </div>

        <button
          onClick={handleVerify}
          disabled={isLoading || otp.join("").length !== 6}
          className="w-full flex justify-center items-center gap-2 py-3 bg-red-600 text-white rounded-lg disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Verifying...
            </>
          ) : (
            "Verify & Continue"
          )}
        </button>

        <div className="mt-6 text-center text-sm">
          <button
            onClick={() => router.push("/auth/login")}
            className="flex items-center justify-center gap-2 mx-auto text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={16} />
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}
