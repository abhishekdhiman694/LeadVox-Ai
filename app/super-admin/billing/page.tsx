"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  Coins,
  CreditCard,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Filter,
  Landmark,
  Calculator,
  ChevronRight,
  Receipt,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Legend,
} from "recharts";

// --- Mock Aggregated Data ---
const revenueTrends = [
  { month: "Sep", revenue: 120000, costs: 85000, margin: 35000 },
  { month: "Oct", revenue: 145000, costs: 92000, margin: 53000 },
  { month: "Nov", revenue: 138000, costs: 98000, margin: 40000 },
  { month: "Dec", revenue: 165000, costs: 105000, margin: 60000 },
  { month: "Jan", revenue: 185000, costs: 112000, margin: 73000 },
];

const costBreakdown = [
  { category: "Carrier/Telecom", value: 45000, color: "#4f46e5" },
  { category: "AI/LLM Compute", value: 38000, color: "#8b5cf6" },
  { category: "Storage/Archival", value: 12000, color: "#06b6d4" },
  { category: "Infrastructure", value: 17000, color: "#94a3b8" },
];

export default function BillingIntelligence() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-8 font-sans">
      {/* HEADER SECTION */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="p-1.5 bg-indigo-600 rounded-lg">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Financial Intelligence
            </h1>
          </div>
          <p className="text-slate-500 font-medium">
            Aggregated Platform Margins & Infrastructure Ledger
          </p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            <Filter className="w-4 h-4" /> Filter Period
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-xl text-sm font-bold text-white hover:bg-indigo-700 transition-all shadow-md">
            <Download className="w-4 h-4" /> Export Ledger
          </button>
        </div>
      </header>

      {/* TOP KPI ROW: THE UNIT ECONOMICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
            Gross Margin
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">39.4%</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> 2.4%
            </span>
          </div>
          <div className="mt-4 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 w-[39.4%]" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
            Carrier Overhead
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">$45.2k</span>
            <span className="text-xs font-bold text-rose-600 flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> 12%
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 font-medium italic">
            Scaling with call volume
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
            AI Cost/Order
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">$0.14</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-0.5">
              <ArrowDownRight className="w-3 h-3" /> 4%
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 font-medium italic">
            Optimized via caching
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
            Est. GST Liability
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">$28.4k</span>
            <span className="text-xs font-bold text-slate-400">
              Current Qtr
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 font-medium italic">
            Accrued metadata
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* REVENUE VS COST TREND */}
        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-lg font-bold text-slate-900">
              Revenue Intelligence
            </h2>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <div className="w-3 h-3 rounded bg-indigo-500" /> Revenue
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <div className="w-3 h-3 rounded bg-slate-200" /> Costs
              </div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrends}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                  tickFormatter={(v) => `$${v / 1000}k`}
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
                  dataKey="revenue"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRev)"
                />
                <Area
                  type="monotone"
                  dataKey="costs"
                  stroke="#94a3b8"
                  strokeWidth={2}
                  fillOpacity={0}
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* COST COMPOSITION */}
        <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-6">
            Cost Leakage Analysis
          </h2>
          <div className="space-y-6">
            {costBreakdown.map((item) => (
              <div key={item.category}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    {item.category}
                  </span>
                  <span className="text-sm font-black text-slate-900">
                    ${(item.value / 1000).toFixed(1)}k
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(item.value / 112000) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-black text-indigo-900 uppercase">
                Margin Alert
              </span>
            </div>
            <p className="text-xs text-indigo-700 leading-relaxed">
              Storage costs have increased by <strong>18%</strong> since Nov.
              Consider archival policy adjustment.
            </p>
          </div>
        </div>
      </div>

      {/* TAX & GST LEDGER (METADATA ONLY) */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-indigo-500" /> GST & Regulatory
            Ledger Summary
          </h2>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
            Aggregated by Region
          </span>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-100">
              <th className="px-8 py-4">Financial Quarter</th>
              <th className="px-8 py-4">Total Taxable Value</th>
              <th className="px-8 py-4">IGST / CGST / SGST Split</th>
              <th className="px-8 py-4">Filing Status</th>
              <th className="px-8 py-4 text-right">Ledger Meta</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              {
                q: "Q4 2025",
                val: "$482,000",
                split: "18% Flat",
                status: "Reconciled",
              },
              {
                q: "Q1 2026",
                val: "$185,000",
                split: "18% Flat",
                status: "Pending",
              },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-5 font-bold text-slate-900">{row.q}</td>
                <td className="px-8 py-5 font-mono text-sm">{row.val}</td>
                <td className="px-8 py-5 text-xs text-slate-500 font-medium">
                  {row.split}
                </td>
                <td className="px-8 py-5">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      row.status === "Reconciled"
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="mt-10 pt-6 border-t border-slate-200 flex justify-between items-center">
        <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span>Ledger Protocol: L-402</span>
          <span>Currency: USD (Base)</span>
        </div>
        <p className="text-[10px] font-black text-slate-300 uppercase">
          Immutably Signed by Finance Controller Node
        </p>
      </footer>
    </div>
  );
}
