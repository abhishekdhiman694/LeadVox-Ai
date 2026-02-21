"use client";

import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useState } from "react";

export default function DeviceCheckPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const verifyDevice = async () => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/device/verify");
      router.push(data.redirectTo);
    } catch {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="max-w-md bg-black border border-gray-800 rounded-xl p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">New Device Detected</h1>
        <p className="text-gray-400 mb-8">
          For security reasons, we need to verify this device before continuing.
        </p>

        <button
          onClick={verifyDevice}
          disabled={loading}
          className="w-full py-3 bg-brand rounded-xl font-semibold"
        >
          {loading ? "Verifying..." : "Verify Device"}
        </button>
      </div>
    </section>
  );
}
