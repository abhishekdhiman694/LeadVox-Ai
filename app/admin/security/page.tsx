"use client";

import React, { useEffect, useState } from "react";
import {
  ShieldCheck,
  Lock,
  UserX,
  MapPin,
  Fingerprint,
  AlertCircle,
  ExternalLink,
  ShieldAlert,
  Search,
  History,
  Flag,
  MonitorSmartphone,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Mock Security Metadata
const loginTrend = [
  { time: "08:00", success: 120, failed: 2 },
  { time: "10:00", success: 240, failed: 5 },
  { time: "12:00", success: 190, failed: 12 }, // Slight anomaly
  { time: "14:00", success: 310, failed: 4 },
  { time: "16:00", success: 280, failed: 3 },
  { time: "18:00", success: 150, failed: 1 },
];

interface Anomaly {
  id: string;
  type: string;
  entity: string;
  time: string;
  severity: "Low" | "Medium" | "High";
  description: string;
}

export default function SecurityLimited() {
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setAnomalies([
        {
          id: "A-102",
          type: "Geographic Mismatch",
          entity: "Astra Biotech Admin",
          time: "14 mins ago",
          severity: "Medium",
          description:
            "Login attempt from outside registered regional IP range.",
        },
        {
          id: "A-105",
          type: "Brute Force Warning",
          entity: "Nexus Pharma Team B",
          time: "2 hours ago",
          severity: "High",
          description:
            "8 failed attempts detected within 60 seconds on SIM-API.",
        },
        {
          id: "A-109",
          type: "Concurrent Session",
          entity: "Zenith Labs Operator",
          time: "Yesterday",
          severity: "Low",
          description:
            "Same credentials used from two different browser fingerprints.",
        },
      ]);
      setLoading(false);
    }, 600);
  }, []);

  return (
    <div className="w-full p-6 lg:p-10 bg-white min-h-screen text-slate-900">
      {/* Header Section */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-10 w-full">
        <div>
          <h1 className="text-3xl font-bold tracking-tight italic">
            Security Awareness
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Regional access monitoring and threat metadata.{" "}
            <span className="text-blue-600 font-bold">Read-only access.</span>
          </p>
        </div>

        <div className="flex gap-3 w-full xl:w-auto">
          <button className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <History size={18} /> View Global Logs
          </button>
          <button className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg">
            <ShieldCheck size={18} /> Run Integrity Check
          </button>
        </div>
      </div>

      {/* Security Pulse Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 w-full">
        <SecurityStat
          label="Failed Logins (24h)"
          value="27"
          trend="+5%"
          trendUp={false}
          icon={<UserX size={20} className="text-rose-500" />}
        />
        <SecurityStat
          label="Active Regional Sessions"
          value="142"
          trend="Stable"
          icon={<MonitorSmartphone size={20} className="text-blue-500" />}
        />
        <SecurityStat
          label="Access Anomalies"
          value="03"
          trend="-2"
          trendUp={true}
          icon={<ShieldAlert size={20} className="text-amber-500" />}
        />
        <SecurityStat
          label="Identity Verified"
          value="99.2%"
          trend="+0.1%"
          icon={<Fingerprint size={20} className="text-emerald-500" />}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 w-full">
        {/* Login Pattern Visualization */}
        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold">Access Pattern Analysis</h3>
              <p className="text-sm text-slate-400">
                Success vs. Failed attempts metadata
              </p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                <div className="w-2 h-2 rounded-full bg-blue-500" /> SUCCESS
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                <div className="w-2 h-2 rounded-full bg-rose-400" /> FAILED
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={loginTrend}>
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
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="success"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={0.1}
                  fill="#3b82f6"
                />
                <Area
                  type="monotone"
                  dataKey="failed"
                  stroke="#fb7185"
                  strokeWidth={2}
                  fillOpacity={0.05}
                  fill="#fb7185"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Anomalies List */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">Detected Anomalies</h3>
            <button className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-blue-600 transition-colors">
              <Search size={16} />
            </button>
          </div>

          <div className="space-y-4 flex-grow overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
            {anomalies.map((anomaly) => (
              <div
                key={anomaly.id}
                className="p-4 rounded-2xl border border-slate-100 hover:border-amber-200 transition-all bg-slate-50/30 group"
              >
                <div className="flex justify-between items-start mb-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                      anomaly.severity === "High"
                        ? "bg-rose-100 text-rose-700"
                        : anomaly.severity === "Medium"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {anomaly.severity}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">
                    {anomaly.time}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {anomaly.type}
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {anomaly.description}
                </p>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-slate-600 uppercase tracking-widest hover:bg-slate-50 transition-all">
                    Acknowledge
                  </button>
                  <button className="px-3 py-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                    <Flag size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Non-Destructive Awareness Panel */}
      <div className="mt-8 bg-indigo-900 rounded-3xl p-10 text-white flex flex-col xl:flex-row items-center justify-between gap-8 shadow-2xl shadow-indigo-200 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="p-5 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
            <Lock size={32} className="text-indigo-200" />
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold">Role-Based Security Protocol</h3>
            <p className="text-indigo-200 text-sm mt-1 max-w-xl font-medium">
              As a Regional Admin, you have visibility into security threats but
              cannot modify account states. Contact the{" "}
              <span className="text-white font-bold underline">
                Super Admin
              </span>{" "}
              for credential resets or entity suspension.
            </p>
          </div>
        </div>
        <button className="relative z-10 flex items-center gap-3 px-8 py-4 bg-white text-indigo-900 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-50 transition-all shadow-xl group">
          Escalate to Super Admin
          <ExternalLink
            size={18}
            className="group-hover:translate-x-1 transition-transform"
          />
        </button>
        {/* Subtle decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
      </div>
    </div>
  );
}

function SecurityStat({ label, value, trend, icon, trendUp = true }: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-slate-50 rounded-2xl text-slate-500">{icon}</div>
        <div
          className={`px-2 py-1 rounded-lg text-[10px] font-black ${
            trendUp ? "bg-green-50 text-green-600" : "bg-rose-50 text-rose-600"
          }`}
        >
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
      </div>
    </div>
  );
}
