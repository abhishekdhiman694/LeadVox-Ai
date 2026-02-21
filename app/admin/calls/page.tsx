"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart3,
  Activity,
  PhoneOff,
  RotateCcw,
  Globe,
  TrendingUp,
  AlertCircle,
  Clock,
  ArrowUpRight,
  Filter,
  Download,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

// Mock Metadata
const volumeData = [
  { time: "00:00", volume: 120, retries: 10 },
  { time: "04:00", volume: 80, retries: 5 },
  { time: "08:00", volume: 450, retries: 45 },
  { time: "12:00", volume: 800, retries: 120 },
  { time: "16:00", volume: 600, retries: 80 },
  { time: "20:00", volume: 300, retries: 30 },
];

const languageData = [
  { name: "English", value: 55, color: "#3b82f6" },
  { name: "Hindi", value: 30, color: "#6366f1" },
  { name: "Spanish", value: 10, color: "#8b5cf6" },
  { name: "Other", value: 5, color: "#cbd5e1" },
];

export default function CallPerformance() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
  }, []);

  if (loading)
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Activity className="text-blue-600 animate-spin" />
          </div>
          <p className="text-slate-400 font-medium italic">
            Aggregating Metadata...
          </p>
        </div>
      </div>
    );

  return (
    <div className="w-full p-6 lg:p-10 bg-white min-h-screen text-slate-900">
      {/* Header */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-10 w-full">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Call Performance Analytics
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Technical metadata and success metrics across regional clusters.
          </p>
        </div>

        <div className="flex gap-3 w-full xl:w-auto">
          <button className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Filter size={18} />
            Filters
          </button>
          <button className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 w-full">
        <MetricCard
          label="Total Call Volume"
          value="124,802"
          trend="+14%"
          icon={<BarChart3 size={20} />}
          description="Last 24 hours"
        />
        <MetricCard
          label="Failure Rate"
          value="0.82%"
          trend="-0.1%"
          trendUp={false}
          icon={<PhoneOff size={20} className="text-rose-500" />}
          description="Network-level drops"
        />
        <MetricCard
          label="Retry Rate"
          value="4.2%"
          trend="+0.5%"
          icon={<RotateCcw size={20} />}
          description="Auto-reconnects"
        />
        <MetricCard
          label="Avg. Duration"
          value="4m 12s"
          trend="Stable"
          icon={<Clock size={20} />}
          description="Metadata aggregate"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 w-full">
        {/* Call Volume & Retries Trend */}
        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold">Volume vs. Retries</h3>
              <p className="text-sm text-slate-400">
                Time-series analysis of system load
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-xs font-bold text-slate-500">Volume</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-300" />
                <span className="text-xs font-bold text-slate-500">
                  Retries
                </span>
              </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeData}>
                <defs>
                  <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="volume"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorVol)"
                />
                <Area
                  type="monotone"
                  dataKey="retries"
                  stroke="#a5b4fc"
                  strokeWidth={2}
                  fill="transparent"
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Language & Technical Breakdown */}
        <div className="flex flex-col gap-8">
          {/* Language Distribution */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex-1">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Globe size={20} className="text-blue-600" />
              Language Distribution
            </h3>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={languageData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {languageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 space-y-3">
              {languageData.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="text-xs font-bold text-slate-600">
                      {lang.name}
                    </span>
                  </div>
                  <span className="text-xs font-black text-slate-900">
                    {lang.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Warning Card */}
          <div className="bg-rose-50 border border-rose-100 rounded-3xl p-6">
            <div className="flex items-center gap-3 text-rose-600 mb-3">
              <AlertCircle size={20} />
              <h4 className="font-bold text-sm">Abnormal Failure Detected</h4>
            </div>
            <p className="text-xs text-rose-700 leading-relaxed font-medium">
              A 1.2% spike in "No Answer" failures has been detected in the West
              Region cluster. No customer data affected.
            </p>
            <button className="mt-4 text-xs font-black text-rose-600 uppercase tracking-widest hover:underline">
              View Technical Logs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  trend,
  icon,
  description,
  trendUp = true,
}: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-slate-50 rounded-2xl text-slate-500">{icon}</div>
        <div
          className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black ${
            trendUp ? "bg-green-50 text-green-600" : "bg-rose-50 text-rose-600"
          }`}
        >
          {trendUp ? (
            <TrendingUp size={12} />
          ) : (
            <TrendingUp size={12} className="rotate-180" />
          )}
          {trend}
        </div>
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
          {label}
        </p>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          {value}
        </h2>
        <p className="text-[10px] text-slate-400 mt-2 font-medium italic">
          {description}
        </p>
      </div>
    </div>
  );
}
