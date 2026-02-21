"use client";

import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Activity,
  Users,
  Zap,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  Globe,
  Clock,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// Updated mock data (more realistic variation)
const trafficData = [
  { time: "00:00", load: 38, volume: 980 },
  { time: "04:00", load: 22, volume: 620 },
  { time: "08:00", load: 76, volume: 4280 },
  { time: "12:00", load: 89, volume: 6840 },
  { time: "16:00", load: 81, volume: 5620 },
  { time: "20:00", load: 54, volume: 3100 },
  { time: "23:59", load: 41, volume: 1450 },
];

const KPICard = ({ title, value, change, icon: Icon, trend }: any) => (
  <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-300">
    <div className="flex justify-between items-start mb-4">
      <div
        className={`p-3 rounded-lg ${trend === "up" ? "bg-green-50" : "bg-red-50"}`}
      >
        <Icon
          className={`w-6 h-6 ${trend === "up" ? "text-green-600" : "text-red-600"}`}
        />
      </div>
      <div
        className={`flex items-center gap-1 text-sm font-medium ${
          trend === "up" ? "text-green-600" : "text-red-600"
        }`}
      >
        {trend === "up" ? (
          <ChevronUp className="w-4 h-4" />
        ) : (
          <ChevronDown className="w-4 h-4" />
        )}
        {change}%
      </div>
    </div>
    <div>
      <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
          {value}
        </span>
      </div>
    </div>
    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500">
      <Clock className="w-3.5 h-3.5" />
      <span>Updated moments ago</span>
    </div>
  </div>
);

const SuperAdminDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("24h");

  return (
    <div className="min-h-screen overflow-y-auto bg-white text-gray-900">
      <div className="p-5 sm:p-6 md:p-8 lg:p-10 max-w-[1920px] mx-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-red-600" />
              Super Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-1.5 text-sm sm:text-base">
              Platform Overview • Multi-Tenant Management
            </p>
          </div>

          <div className="flex items-center gap-4 bg-gray-50 px-5 py-3 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-semibold text-green-700">
                All Systems Operational
              </span>
            </div>
            <div className="hidden sm:block border-l border-gray-300 pl-4">
              <span className="text-xs text-gray-500 block uppercase font-semibold tracking-wide">
                30-day Uptime
              </span>
              <span className="text-sm font-mono font-bold text-gray-900">
                99.998%
              </span>
            </div>
          </div>
        </header>

        {/* KPI Grid - more responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-10">
          <KPICard
            title="Total Tenants"
            value="124,502"
            change="12.5"
            icon={Globe}
            trend="up"
          />
          <KPICard
            title="Active Users"
            value="8,921"
            change="4.2"
            icon={Users}
            trend="up"
          />
          <KPICard
            title="Revenue Multiple"
            value="2.41×"
            change="0.8"
            icon={DollarSign}
            trend="up"
          />
          <KPICard
            title="Avg Latency"
            value="42ms"
            change="1.2"
            icon={Activity}
            trend="down"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Chart - takes more space */}
          <div className="lg:col-span-2 bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Platform Traffic & Load
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Cross-tenant request volume & system load
                </p>
              </div>
              <div className="flex gap-2 self-end sm:self-auto">
                {["24h", "7d", "30d"].map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      selectedPeriod === period
                        ? "bg-red-600 text-white shadow-sm"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[320px] sm:h-[380px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient
                      id="colorVolume"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#dc2626"
                        stopOpacity={0.25}
                      />
                      <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f3f4f6"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="time"
                    stroke="#9ca3af"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    padding={{ left: 10, right: 10 }}
                  />
                  <YAxis
                    stroke="#9ca3af"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value.toLocaleString()}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                    }}
                    labelStyle={{ color: "#111827", fontWeight: 600 }}
                    itemStyle={{ color: "#dc2626" }}
                  />
                  <Legend verticalAlign="top" height={36} />
                  <Area
                    name="Request Volume"
                    type="monotone"
                    dataKey="volume"
                    stroke="#dc2626"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorVolume)"
                  />
                  <Line
                    name="System Load %"
                    type="monotone"
                    dataKey="load"
                    stroke="#7c3aed"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Alerts & Status Panel */}
          <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm flex flex-col">
            <div className="flex items-center gap-2.5 mb-6">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <h2 className="text-lg font-semibold text-gray-900">
                Risk & Health Alerts
              </h2>
            </div>

            <div className="space-y-4 flex-1">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex justify-between items-start mb-1.5">
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                    Latency Spike Detected
                  </span>
                  <span className="text-xs text-gray-500 font-mono">
                    14:22 UTC
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  US-EAST-1 region showing +15% header processing delay.
                </p>
                <div className="mt-3 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-3/5 rounded-full" />
                </div>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex justify-between items-start mb-1.5">
                  <span className="text-xs font-bold text-green-700 uppercase tracking-wide">
                    Compliance Audit
                  </span>
                  <span className="text-xs text-gray-500 font-mono">
                    12:10 UTC
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  Monthly integrity check{" "}
                  <span className="font-semibold">passed</span> across all
                  nodes.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-gray-100">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Tenant Capacity
              </h4>
              <div className="flex justify-between items-center mb-2 text-sm">
                <span className="text-gray-700 font-medium">
                  124,502 / 1,000,000
                </span>
                <span className="text-gray-500 font-medium">12.45%</span>
              </div>
              <div className="bg-gray-200 h-2.5 rounded-full overflow-hidden">
                <div className="bg-red-600 h-full w-[12.45%]" />
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-12 py-6 text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-200">
          <div className="flex gap-6">
            <span>Encryption: AES-256-GCM</span>
            <span>TLS: 1.3</span>
            <span>Monitoring: Active</span>
          </div>
          <div>© 2026 Platform Admin • All rights reserved</div>
        </footer>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
