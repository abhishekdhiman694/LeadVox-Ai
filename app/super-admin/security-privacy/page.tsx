"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  Key,
  Lock,
  Unlock,
  Globe,
  ShieldCheck,
  Fingerprint,
  AlertTriangle,
  EyeOff,
  Activity,
  RotateCw,
  Search,
  Terminal,
  ServerOff,
  ChevronRight,
} from "lucide-react";

// --- Mock Security Data ---
const ACCESS_ANOMALIES = [
  {
    id: "AN-9921",
    type: "Geo-Velocity Violation",
    source: "IP: 103.21.14.2",
    location: "Singapore (Proxy)",
    severity: "High",
    time: "4m ago",
  },
  {
    id: "AN-9810",
    type: "Credential Stuffing Pattern",
    source: "IP: 45.12.90.11",
    location: "Frankfurt, DE",
    severity: "Medium",
    time: "12m ago",
  },
  {
    id: "AN-9755",
    type: "Admin Privilege Escalation",
    source: "Internal-Node_04",
    location: "Platform-Local",
    severity: "Critical",
    time: "1h ago",
  },
];

export default function SecurityPrivacy() {
  const [isLocked, setIsLocked] = useState(false);
  const [isRotationPending, setIsRotationPending] = useState(false);

  const handleGlobalLock = () => {
    setIsLocked(!isLocked);
    // In real app → call API to lock/unlock platform sessions
  };

  const handleKeyRotation = () => {
    setIsRotationPending(true);
    // In real app → trigger secure key rotation workflow + show confirmation / progress
    setTimeout(() => setIsRotationPending(false), 2200); // fake delay
  };

  return (
    <div className="min-h-screen overflow-y-auto bg-white text-gray-900">
      <div className="p-5 sm:p-6 md:p-8 lg:p-10 max-w-[1920px] mx-auto">
        {/* Header */}
        <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-5 md:gap-6 mb-8 lg:mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div
                className={`p-3 rounded-xl shadow-sm ${isLocked ? "bg-red-600" : "bg-gray-800"}`}
              >
                <ShieldAlert className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                Security Operations
              </h1>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Activity className="w-4 h-4 text-green-600" />
              Zero-Trust Engine:{" "}
              <span className="font-mono font-semibold text-gray-800">
                ACTIVE
              </span>
            </div>
          </div>

          <button
            onClick={handleGlobalLock}
            className={`flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-lg font-medium text-sm transition-all shadow-sm border ${
              isLocked
                ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
            }`}
          >
            {isLocked ? (
              <>
                {" "}
                <Unlock className="w-4.5 h-4.5" /> Release Lock{" "}
              </>
            ) : (
              <>
                {" "}
                <ServerOff className="w-4.5 h-4.5" /> Emergency Lockdown{" "}
              </>
            )}
          </button>
        </header>

        {/* Lock Warning Banner */}
        {isLocked && (
          <div className="mb-8 p-5 sm:p-6 bg-red-50 border border-red-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-full">
                <Lock className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-red-800">
                  Platform Locked
                </h3>
                <p className="text-sm text-red-700 mt-0.5">
                  All sessions terminated • API endpoints in restricted mode
                </p>
              </div>
            </div>
            <span className="text-xs font-mono bg-red-100 text-red-800 px-3 py-1.5 rounded-lg font-medium">
              AUTH_STATE: LOCKED
            </span>
          </div>
        )}

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-8 lg:mb-10">
          <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Encryption
              </p>
              <ShieldCheck className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">AES-256-GCM</p>
            <div className="mt-3 flex items-center gap-1.5">
              <div className="h-1.5 flex-1 bg-green-500 rounded-full" />
              <div className="h-1.5 flex-1 bg-green-500 rounded-full" />
              <div className="h-1.5 flex-1 bg-green-200 rounded-full" />
              <span className="text-xs text-gray-600 font-medium ml-2">
                Optimal
              </span>
            </div>
          </div>

          <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Key Rotation
              </p>
              <RotateCw className="w-5 h-5 text-indigo-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">14 Days</p>
            <p className="text-xs text-gray-600 mt-1.5">Last: Jan 11, 2026</p>
          </div>

          <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Failed Auth
              </p>
              <Fingerprint className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-red-700">0.04%</p>
            <p className="text-xs text-red-600 mt-1.5 font-medium">
              ↑ 8-hour trend
            </p>
          </div>

          <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Privacy
              </p>
              <EyeOff className="w-5 h-5 text-indigo-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">100 / 100</p>
            <p className="text-xs text-gray-600 mt-1.5">
              No PII leakage detected
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Anomalies Table */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-indigo-600" /> Threat
                Intelligence
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wide border-b border-gray-200">
                    <th className="px-6 py-4 text-left">Event ID / Time</th>
                    <th className="px-6 py-4 text-left">Source</th>
                    <th className="px-6 py-4 text-left">Type</th>
                    <th className="px-6 py-4 text-right">Severity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {ACCESS_ANOMALIES.map((anomaly) => (
                    <tr
                      key={anomaly.id}
                      className="hover:bg-gray-50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-mono font-medium text-gray-800">
                            {anomaly.id}
                          </span>
                          <span className="text-xs text-gray-500 mt-0.5">
                            {anomaly.time}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-900">
                            {anomaly.source}
                          </span>
                          <span className="text-xs text-gray-500 mt-0.5">
                            {anomaly.location}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {anomaly.type}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium uppercase ${
                            anomaly.severity === "Critical"
                              ? "bg-red-100 text-red-800"
                              : anomaly.severity === "High"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {anomaly.severity}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-gray-100 bg-gray-50 text-center">
              <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 mx-auto">
                Enter Forensics Mode <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-5 flex items-center gap-2.5">
                <Key className="w-5 h-5 text-indigo-600" /> Key Management
              </h2>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Master Key Age
                    </label>
                    <span className="text-sm font-medium text-amber-700">
                      88% Expired
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 w-[88%]" />
                  </div>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-800">
                      Master keys approaching end-of-life.
                      <br />
                      <strong className="font-semibold">
                        Force rotation recommended.
                      </strong>
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleKeyRotation}
                  disabled={isRotationPending}
                  className={`w-full py-3.5 rounded-lg text-sm font-medium transition-all shadow-sm flex items-center justify-center gap-2 ${
                    isRotationPending
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-gray-800 text-white hover:bg-gray-900"
                  }`}
                >
                  <RotateCw
                    className={`w-4 h-4 ${isRotationPending ? "animate-spin" : ""}`}
                  />
                  {isRotationPending ? "Rotating..." : "Force Key Rotation"}
                </button>

                <p className="text-xs text-gray-500 text-center italic">
                  Action logged permanently in audit trail
                </p>
              </div>
            </div>

            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-indigo-800 mb-2">
                Investigation Suite
              </h3>
              <p className="text-sm text-indigo-700 mb-4 leading-relaxed">
                Cross-tenant forensic analysis without exposing sensitive tenant
                data.
              </p>
              <button className="w-full py-3 bg-white border border-indigo-200 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors">
                Launch Suite
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 py-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span className="font-medium">SSL / TLS Health: 100%</span>
            </div>
            <div className="flex items-center gap-2 font-mono">
              <Terminal className="w-4 h-4" /> Node: 0xSecure_77821
            </div>
          </div>
          <p className="text-gray-600 font-medium">
            Platform Integrity • Verified 2026
          </p>
        </footer>
      </div>
    </div>
  );
}
