"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function MFAPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const verifyMFA = async () => {
    setError("");
    try {
      const { data } = await api.post("/auth/mfa/verify", { code });

      if (data.nextStep === "DEVICE_VERIFICATION") {
        router.push("/auth/device-check");
      } else {
        router.push(data.redirectTo);
      }
    } catch (err: any) {
      setError("Invalid MFA code");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-black border border-gray-800 rounded-xl p-8">
        <h1 className="text-2xl font-bold mb-4">Multi-Factor Authentication</h1>
        <p className="text-gray-400 mb-6">
          Enter the 6-digit code from your authenticator app.
        </p>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <input
          type="text"
          placeholder="6-digit code"
          className="w-full mb-6 p-3 rounded bg-gray-900 border border-gray-700"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button
          onClick={verifyMFA}
          className="w-full py-3 bg-brand rounded-xl font-semibold"
        >
          Verify
        </button>
      </div>
    </section>
  );
}
