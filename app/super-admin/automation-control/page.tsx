"use client";

import React, { useState } from "react";
import {
  Cpu,
  PauseCircle,
  PlayCircle,
  AlertCircle,
  UserCheck,
  BarChart3,
  Zap,
  Sliders,
  ShieldAlert,
  Search,
  ChevronRight,
  Info,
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
} from "recharts";

// --- Mock Data ---
const governanceData = [
  { day: "Mon", volume: 4500, overrides: 120 },
  { day: "Tue", volume: 5200, overrides: 150 },
  { day: "Wed", volume: 4800, overrides: 400 }, // High override spike
  { day: "Thu", volume: 6100, overrides: 180 },
  { day: "Fri", volume: 5900, overrides: 210 },
];

const acceptanceData = [
  { name: "Accepted", value: 82, color: "#10b981" },
  { name: "Modified", value: 12, color: "#f59e0b" },
  { name: "Rejected", value: 6, color: "#ef4444" },
];

const AUTOMATION_FLOWS = [
  {
    id: "FL-01",
    name: "Order Draft Generation",
    status: "Active",
    sensitivity: 85,
    overrides: "2.4%",
  },
  {
    id: "FL-02",
    name: "Compliance Classification",
    status: "Active",
    sensitivity: 92,
    overrides: "0.8%",
  },
  {
    id: "FL-03",
    name: "Provider Intent Verification",
    status: "Paused",
    sensitivity: 70,
    overrides: "14.2%",
  },
];

export default function AIGovernance() {
  const [isGlobalPaused, setIsGlobalPaused] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-8 font-sans">
      {/* GLOBAL SAFETY HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Cpu className="w-8 h-8 text-indigo-600" />
            AI Governance & Oversight
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Platform-wide automation control and algorithmic accountability.
          </p>
        </div>

        <button
          onClick={() => setIsGlobalPaused(!isGlobalPaused)}
          className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all shadow-sm ${
            isGlobalPaused
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
              : "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
          }`}
        >
          {isGlobalPaused ? (
            <>
              {" "}
              <PlayCircle className="w-5 h-5" /> Resume Global AI
              Operations{" "}
            </>
          ) : (
            <>
              {" "}
              <PauseCircle className="w-5 h-5" /> Pause Global AI
              Operations{" "}
            </>
          )}
        </button>
      </header>

      {isGlobalPaused && (
        <div className="mb-8 p-4 bg-rose-50 border-l-4 border-rose-500 rounded-r-xl flex items-center gap-4 animate-pulse">
          <ShieldAlert className="text-rose-600 w-6 h-6" />
          <span className="text-rose-800 font-bold uppercase tracking-wide text-sm">
            Emergency Protocol Active: All AI Drafts and Automations are
            currently suspended.
          </span>
        </div>
      )}

      {/* KPI GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <Zap className="w-5 h-5 text-indigo-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase">
              24h Volume
            </span>
          </div>
          <p className="text-2xl font-black text-slate-900">2.4M</p>
          <p className="text-xs text-slate-500 mt-1 font-medium italic">
            Tokens Processed
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <UserCheck className="w-5 h-5 text-emerald-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase">
              Acceptance Rate
            </span>
          </div>
          <p className="text-2xl font-black text-slate-900">88.2%</p>
          <p className="text-xs text-emerald-600 mt-1 font-bold">
            +2.1% from Avg
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <AlertCircle className="w-5 h-5 text-rose-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase">
              Human Overrides
            </span>
          </div>
          <p className="text-2xl font-black text-slate-900">1.4%</p>
          <p className="text-xs text-slate-500 mt-1 font-medium italic">
            Discrepancy detected
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <BarChart3 className="w-5 h-5 text-amber-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase">
              False Positives
            </span>
          </div>
          <p className="text-2xl font-black text-slate-900">0.02%</p>
          <p className="text-xs text-amber-600 mt-1 font-bold italic">
            Critical Threshold Safe
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* CHART: HUMAN VS AI OVERRIDES */}
        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-lg font-bold text-slate-900">
              Automation Accuracy Trend
            </h2>
            <div className="flex gap-4 text-xs font-bold uppercase text-slate-400">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-indigo-500" /> Total Vol
              </span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-rose-400" /> Overrides
              </span>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={governanceData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="volume"
                  stroke="#6366f1"
                  fill="#e0e7ff"
                />
                <Area
                  type="monotone"
                  dataKey="overrides"
                  stroke="#f43f5e"
                  fill="#fff1f2"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE: ACCEPTANCE SPLIT */}
        <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-2">
            Decision Outcomes
          </h2>
          <p className="text-sm text-slate-500 mb-6 italic">
            Human-AI Collaboration Ratio
          </p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={acceptanceData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {acceptanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {acceptanceData.map((item) => (
              <div
                key={item.name}
                className="flex justify-between text-xs font-bold"
              >
                <span className="text-slate-500">{item.name}</span>
                <span className="text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AUTOMATION FLOWS TABLE */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-500" /> Active Automation
            Flows
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search flows..."
              className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-1 focus:ring-indigo-500 w-64"
            />
          </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 text-[10px] uppercase font-black tracking-widest text-slate-400">
              <th className="px-8 py-4">Flow Identity</th>
              <th className="px-8 py-4">Current Status</th>
              <th className="px-8 py-4">Sensitivity Threshold</th>
              <th className="px-8 py-4">Override Freq.</th>
              <th className="px-8 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {AUTOMATION_FLOWS.map((flow) => (
              <tr key={flow.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900">
                      {flow.name}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {flow.id}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      flow.status === "Active"
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {flow.status}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3 w-48">
                    <input
                      type="range"
                      className="flex-1 accent-indigo-600 h-1.5 bg-slate-200 rounded-lg appearance-none"
                      defaultValue={flow.sensitivity}
                    />
                    <span className="text-xs font-bold text-slate-700">
                      {flow.sensitivity}%
                    </span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span
                    className={`text-sm font-mono ${parseFloat(flow.overrides) > 10 ? "text-rose-500 font-bold" : "text-slate-600"}`}
                  >
                    {flow.overrides}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="text-slate-400 hover:text-indigo-600 p-2 rounded-lg transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="mt-10 flex items-center justify-between text-slate-400">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4" />
          <span className="text-xs italic">
            Model: Regulatory-LLM v2.1 • Latency Target: &lt;200ms
          </span>
        </div>
        <p className="text-[10px] uppercase font-black tracking-widest">
          © 2026 AI-Telecom Compliance Node
        </p>
      </footer>
    </div>
  );
}
