"use client";

import React, { useEffect, useState } from "react";
import {
  IndianRupee,
  TrendingDown,
  Zap,
  PieChart,
  FileText,
  AlertCircle,
  Download,
  ChevronRight,
  Calculator,
  ArrowUpRight,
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

interface UsageData {
  id: string;
  companyName: string;
  minutesUsed: number;
  baseCost: number;
  gstAmount: number;
  totalCost: number;
  efficiencyScore: number; // 0-100
}

const chartData = [
  { name: "Astra Biotech", cost: 125000 },
  { name: "Nexus Pharma", cost: 84000 },
  { name: "Zenith Labs", cost: 195000 },
  { name: "Global Health", cost: 42000 },
  { name: "BioGenix", cost: 67000 },
];

export default function BillingUsage() {
  const [data, setData] = useState<UsageData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setData([
        {
          id: "1",
          companyName: "Astra Biotech",
          minutesUsed: 45000,
          baseCost: 125000,
          gstAmount: 22500,
          totalCost: 147500,
          efficiencyScore: 92,
        },
        {
          id: "2",
          companyName: "Nexus Pharma",
          minutesUsed: 28000,
          baseCost: 84000,
          gstAmount: 15120,
          totalCost: 99120,
          efficiencyScore: 84,
        },
        {
          id: "3",
          companyName: "Zenith Labs",
          minutesUsed: 72000,
          baseCost: 195000,
          gstAmount: 35100,
          totalCost: 230100,
          efficiencyScore: 78,
        },
        {
          id: "4",
          companyName: "Global Health",
          minutesUsed: 12000,
          baseCost: 42000,
          gstAmount: 7560,
          totalCost: 49560,
          efficiencyScore: 95,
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
          <h1 className="text-3xl font-bold tracking-tight">
            Billing & Optimization
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Regional financial oversight, tax summaries, and usage planning.
          </p>
        </div>

        <div className="flex gap-3 w-full xl:w-auto">
          <div className="bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-xl flex items-center gap-3">
            <Zap className="text-emerald-600" size={18} />
            <div>
              <p className="text-[10px] font-bold text-emerald-700 uppercase">
                Optimization Alert
              </p>
              <p className="text-xs font-semibold text-emerald-900">
                ₹12,400 potential monthly savings
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <FileText size={18} /> Tax Reports
          </button>
        </div>
      </div>

      {/* Financial Pulse Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
            Regional Spend (MTD)
          </p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              ₹5,26,280
            </h2>
            <span className="text-xs font-bold text-green-600 flex items-center">
              <ArrowUpRight size={12} /> 8.2%
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-medium">
            Vs. ₹4,86,400 last month
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
            Projected Total
          </p>
          <h2 className="text-3xl font-black text-blue-600 tracking-tight">
            ₹7,42,000
          </h2>
          <div className="w-full h-1.5 bg-slate-100 rounded-full mt-4 overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full"
              style={{ width: "70%" }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-medium italic">
            70% of regional budget utilized
          </p>
        </div>

        <div className="bg-indigo-600 border border-indigo-700 rounded-2xl p-6 shadow-lg shadow-indigo-100 text-white">
          <div className="flex justify-between items-start mb-2">
            <p className="text-xs font-bold text-indigo-100 uppercase tracking-widest">
              GST Summary (18%)
            </p>
            <Calculator size={18} className="opacity-60" />
          </div>
          <h2 className="text-3xl font-black tracking-tight">₹94,730</h2>
          <p className="text-[11px] text-indigo-100 mt-2 font-medium">
            Aggregate tax for all regional entities
          </p>
        </div>
      </div>

      {/* Usage Charts & Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 w-full">
        {/* Cost Distribution Chart */}
        <div className="xl:col-span-1 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Cost by Entity</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={true}
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  width={100}
                />
                <Tooltip
                  cursor={{ fill: "transparent" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar dataKey="cost" radius={[0, 4, 4, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={index === 2 ? "#3b82f6" : "#e2e8f0"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Breakdown Table */}
        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-bold">Usage Breakdown</h3>
            <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline">
              View All Partners <ChevronRight size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    Partner Entity
                  </th>
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">
                    Mins Used
                  </th>
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">
                    Base Cost
                  </th>
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">
                    GST (18%)
                  </th>
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">
                    Final Total
                  </th>
                  <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center">
                    Efficiency
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-5 font-bold text-slate-900 text-sm">
                      {item.companyName}
                    </td>
                    <td className="px-6 py-5 text-right font-medium text-slate-600 text-sm">
                      {item.minutesUsed.toLocaleString()}
                    </td>
                    <td className="px-6 py-5 text-right font-medium text-slate-600 text-sm">
                      ₹{item.baseCost.toLocaleString()}
                    </td>
                    <td className="px-6 py-5 text-right font-medium text-slate-400 text-xs">
                      ₹{item.gstAmount.toLocaleString()}
                    </td>
                    <td className="px-6 py-5 text-right font-black text-slate-900 text-sm">
                      ₹{item.totalCost.toLocaleString()}
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col items-center gap-1">
                        <span
                          className={`text-[10px] font-bold ${item.efficiencyScore > 90 ? "text-emerald-600" : "text-amber-600"}`}
                        >
                          {item.efficiencyScore}%
                        </span>
                        <div className="w-12 h-1 bg-slate-100 rounded-full">
                          <div
                            className={`h-full rounded-full ${item.efficiencyScore > 90 ? "bg-emerald-500" : "bg-amber-500"}`}
                            style={{ width: `${item.efficiencyScore}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
