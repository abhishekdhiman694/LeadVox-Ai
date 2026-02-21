"use client";

import React, { useEffect, useState } from "react";
import {
  Building2,
  Cpu,
  PhoneCall,
  IndianRupee,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

// Mock Data for Trends
const performanceData = [
  { name: "Week 1", calls: 4000, cost: 2400 },
  { name: "Week 2", calls: 3000, cost: 1398 },
  { name: "Week 3", calls: 2000, cost: 9800 },
  { name: "Week 4", calls: 2780, cost: 3908 },
];

interface AdminOverview {
  companies: number;
  simsAssigned: number;
  callVolume: number;
  monthlyUsage: number;
  riskCount: number;
}

export default function AdminDashboard() {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating API call
    setTimeout(() => {
      setData({
        companies: 24,
        simsAssigned: 1240,
        callVolume: 85400,
        monthlyUsage: 452000,
        riskCount: 3,
      });
      setLoading(false);
    }, 800);
  }, []);

  if (loading)
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );

  return (
    <div className="p-6 lg:p-10 bg-white min-h-screen text-slate-900">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Regional Overview
          </h1>
          <p className="text-slate-500 mt-1">
            Monitoring performance across all partner pharma entities.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all shadow-sm">
            Export Report
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-all shadow-md">
            Add Company
          </button>
        </div>
      </div>

      {/* Risk Alert Section - Highlighted as per Prompt */}
      {data && data.riskCount > 0 && (
        <div className="mb-8 flex items-center gap-4 p-4 bg-orange-50 border border-orange-100 rounded-xl">
          <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
            <AlertTriangle size={20} />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-orange-900">
              Capacity Risks Detected
            </h4>
            <p className="text-sm text-orange-700 font-medium">
              3 companies are approaching 90% SIM allocation limits.
            </p>
          </div>
          <button className="text-sm font-bold text-orange-700 underline underline-offset-4">
            View Details
          </button>
        </div>
      )}

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          label="Total Companies"
          value={data?.companies}
          icon={<Building2 size={20} />}
          trend="+2 this month"
          trendUp={true}
        />
        <StatCard
          label="SIMs Allocated"
          value={data?.simsAssigned.toLocaleString()}
          icon={<Cpu size={20} />}
          trend="84% Capacity"
          trendUp={false}
        />
        <StatCard
          label="Call Volume"
          value={data?.callVolume.toLocaleString()}
          icon={<PhoneCall size={20} />}
          trend="+12.5%"
          trendUp={true}
        />
        <StatCard
          label="Monthly Revenue"
          value={`₹${(data?.monthlyUsage || 0) / 1000}k`}
          icon={<IndianRupee size={20} />}
          trend="+5.2%"
          trendUp={true}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Analysis */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Performance Trends</h3>
            <select className="bg-slate-50 border-none text-xs font-semibold rounded-md p-1 focus:ring-0 cursor-pointer">
              <option>Last 30 Days</option>
              <option>Last 6 Months</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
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
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="calls"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorCalls)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick List - Usage by Company */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">High Usage Units</h3>
            <MoreHorizontal
              size={20}
              className="text-slate-400 cursor-pointer"
            />
          </div>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-xs">
                    PH
                  </div>
                  <div>
                    <p className="text-sm font-bold">PharmaCorp {item}</p>
                    <p className="text-xs text-slate-500">240 SIMs Active</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-blue-600">₹42,000</p>
                  <p className="text-[10px] text-green-600 font-bold flex items-center justify-end">
                    <ArrowUpRight size={10} /> 4%
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
            View All Partners
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  trend,
  trendUp,
}: {
  label: string;
  value: any;
  icon: React.ReactNode;
  trend: string;
  trendUp: boolean;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-slate-50 rounded-lg text-slate-600">{icon}</div>
        <span
          className={`text-[10px] font-bold px-2 py-1 rounded-full ${
            trendUp ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
          }`}
        >
          {trend}
        </span>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="text-2xl font-black mt-1 text-slate-900 tracking-tight">
          {value}
        </p>
      </div>
    </div>
  );
}
