"use client";

import React, { useState } from "react";
import {
  Radio,
  Database,
  Activity,
  Cpu,
  ArrowRightLeft,
  AlertCircle,
  Wifi,
  Terminal,
  RefreshCw,
  Power,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// --- Types & Mock Data ---
const carrierData = [
  { name: "Verizon", asr: 98.2, latency: 120, color: "#dc2626" },
  { name: "Vodafone", asr: 97.8, latency: 145, color: "#b91c1c" },
  { name: "AT&T", asr: 94.5, latency: 110, color: "#2563eb" },
  { name: "T-Mobile", asr: 89.1, latency: 180, color: "#c026d3" },
];

const Gateways = [
  {
    id: "GW-ALPHA-01",
    region: "US-EAST",
    status: "Optimal",
    load: 42,
    type: "Primary",
  },
  {
    id: "GW-BRAVO-02",
    region: "EU-WEST",
    status: "Optimal",
    load: 28,
    type: "Primary",
  },
  {
    id: "GW-FAILOVER-99",
    region: "GLOBAL",
    status: "Standby",
    load: 0,
    type: "Failover",
  },
];

const SIMPools = [
  {
    id: "POOL-A",
    carrier: "Verizon",
    active: 450,
    total: 500,
    health: 98,
    status: "Online",
  },
  {
    id: "POOL-B",
    carrier: "Vodafone",
    active: 120,
    total: 200,
    health: 65,
    status: "Degraded",
  },
  {
    id: "POOL-C",
    carrier: "AT&T",
    active: 890,
    total: 1000,
    health: 99,
    status: "Online",
  },
];

export default function TelecomControl() {
  const [isOverrideModal, setOverrideModal] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const triggerAction = (action: string) => {
    setSelectedAction(action);
    setOverrideModal(true);
  };

  return (
    <div className="min-h-screen overflow-y-auto bg-white text-gray-900">
      <div className="p-5 sm:p-6 md:p-8 lg:p-10 max-w-[1920px] mx-auto">
        {/* Header */}
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 md:gap-6 mb-8 lg:mb-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Radio className="w-7 h-7 sm:w-8 sm:h-8 text-red-600" />
              Telecom Command Center
            </h1>
            <p className="text-gray-600 mt-1.5 text-sm sm:text-base flex items-center gap-2">
              Real-time Carrier & Gateway Monitoring • Failover Control
            </p>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <div className="bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-lg flex items-center gap-3 shadow-sm">
              <div className="flex -space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-white" />
                <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-white" />
                <div className="w-3 h-3 rounded-full bg-gray-300 border-2 border-white" />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-gray-700">
                Failover Readiness: <span className="text-green-600">High</span>
              </div>
            </div>
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 shadow-sm">
              <RefreshCw className="w-4 h-4" /> Sync All
            </button>
          </div>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Gateway Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {Gateways.map((gw) => (
              <div
                key={gw.id}
                className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm hover:shadow-md transition-all group"
              >
                <div className="flex justify-between items-start mb-5">
                  <div
                    className={`p-2.5 rounded-lg ${gw.type === "Failover" ? "bg-amber-100" : "bg-red-50"}`}
                  >
                    <Cpu
                      className={`w-5 h-5 ${gw.type === "Failover" ? "text-amber-600" : "text-red-600"}`}
                    />
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      gw.status === "Optimal"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {gw.status}
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 text-base mb-1">
                  {gw.id}
                </h3>
                <p className="text-xs text-gray-500 font-mono mb-4">
                  {gw.region} • {gw.type}
                </p>

                <div className="space-y-2 mb-5">
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Current Load</span>
                    <span className="font-medium">{gw.load}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-1000 ${
                        gw.load > 80
                          ? "bg-red-600"
                          : gw.load > 50
                            ? "bg-amber-500"
                            : "bg-emerald-600"
                      }`}
                      style={{ width: `${gw.load}%` }}
                    />
                  </div>
                </div>

                <button
                  onClick={() => triggerAction(`Route management for ${gw.id}`)}
                  className="w-full py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors flex items-center justify-center gap-1.5"
                >
                  Manage Gateway <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Carrier Performance Chart */}
          <div className="lg:col-span-4 bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2.5">
                <BarChart3 className="w-5 h-5 text-red-600" /> Carrier ASR
              </h2>
              <span className="text-xs text-gray-500 font-mono">Live</span>
            </div>
            <div className="h-56 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={carrierData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f3f4f6"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#9ca3af"
                    fontSize={12}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <Tooltip
                    cursor={{ fill: "#f3f4f6" }}
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                    }}
                    labelStyle={{ color: "#111827", fontWeight: 600 }}
                  />
                  <Bar dataKey="asr" radius={[6, 6, 0, 0]} barSize={32}>
                    {carrierData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* SIM Pool Table */}
          <div className="lg:col-span-12 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2.5">
                <Wifi className="w-5 h-5 text-red-600" /> SIM Pool Registry
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase font-semibold text-gray-500">
                    <th className="px-6 py-4 text-left">Pool ID</th>
                    <th className="px-6 py-4 text-left">Carrier</th>
                    <th className="px-6 py-4 text-left">Active / Total</th>
                    <th className="px-6 py-4 text-left">Health</th>
                    <th className="px-6 py-4 text-right">Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {SIMPools.map((pool) => (
                    <tr
                      key={pool.id}
                      className="hover:bg-gray-50 transition-colors group"
                    >
                      <td className="px-6 py-4 font-mono text-sm font-medium text-gray-800">
                        {pool.id}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {pool.carrier}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {pool.active.toLocaleString()} /{" "}
                        {pool.total.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-2.5 h-2.5 rounded-full ${
                              pool.health >= 90
                                ? "bg-green-500"
                                : pool.health >= 70
                                  ? "bg-amber-500"
                                  : "bg-red-500"
                            }`}
                          />
                          <span className="text-sm font-medium text-gray-900">
                            {pool.health}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() =>
                            triggerAction(`Emergency disable pool ${pool.id}`)
                          }
                          className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            pool.status === "Degraded"
                              ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                              : "bg-red-50 text-red-700 hover:bg-red-100"
                          }`}
                        >
                          {pool.status === "Degraded"
                            ? "Inspect"
                            : "Disable Pool"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Emergency Override Modal */}
        {isOverrideModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white border border-gray-200 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden">
              <div className="p-7 text-center border-b border-gray-200 bg-red-50">
                <div className="inline-flex p-4 rounded-full bg-red-100 text-red-600 mb-5">
                  <Power className="w-10 h-10" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  Critical Override
                </h2>
                <p className="text-gray-600 text-sm mb-6">
                  Action:{" "}
                  <span className="font-mono font-semibold text-red-700">
                    {selectedAction}
                  </span>
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200 mb-6">
                  <label className="text-xs uppercase font-semibold text-gray-600 block mb-2.5">
                    Reason for Intervention (Required)
                  </label>
                  <textarea
                    placeholder="Describe the reason and expected impact..."
                    className="w-full bg-white border border-gray-300 rounded-lg p-3.5 text-sm text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none resize-none h-28"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setOverrideModal(false)}
                    className="flex-1 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors order-2 sm:order-1"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 py-3 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-all shadow-md shadow-red-200/50 active:scale-[0.98] order-1 sm:order-2">
                    Confirm & Execute
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 px-6 py-3.5 border-t border-gray-200 text-xs text-gray-500 font-medium flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5" />
                <span>
                  SUPER_ADMIN •{" "}
                  {new Date().toLocaleString("en-US", {
                    timeZone: "Asia/Kolkata",
                  })}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
