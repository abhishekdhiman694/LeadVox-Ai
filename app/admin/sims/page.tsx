"use client";

import React, { useEffect, useState } from "react";
import {
  Cpu,
  ToggleLeft,
  ToggleRight,
  PhoneForwarded,
  History,
  ShieldAlert,
  Search,
  Filter,
  Plus,
  ArrowRightLeft,
  Settings2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface SIM {
  id: string;
  iccid: string;
  provider: string;
  assignedCompany: string;
  status: "Active" | "Paused" | "Blocked" | "Pending";
  concurrentLimit: number;
  costPerMin: number;
  monthlyBase: number;
}

export default function SIMManagement() {
  const [sims, setSims] = useState<SIM[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated API Fetch
    setTimeout(() => {
      setSims([
        {
          id: "S1",
          iccid: "...8842",
          provider: "Airtel Business",
          assignedCompany: "Astra Biotech",
          status: "Active",
          concurrentLimit: 5,
          costPerMin: 0.4,
          monthlyBase: 500,
        },
        {
          id: "S2",
          iccid: "...1120",
          provider: "Reliance Jio",
          assignedCompany: "Nexus Pharma",
          status: "Paused",
          concurrentLimit: 10,
          costPerMin: 0.35,
          monthlyBase: 800,
        },
        {
          id: "S3",
          iccid: "...4491",
          provider: "Vodafone Idea",
          assignedCompany: "Zenith Labs",
          status: "Active",
          concurrentLimit: 8,
          costPerMin: 0.45,
          monthlyBase: 600,
        },
        {
          id: "S4",
          iccid: "...0023",
          provider: "Airtel Business",
          assignedCompany: "Global Health",
          status: "Blocked",
          concurrentLimit: 2,
          costPerMin: 0.4,
          monthlyBase: 500,
        },
        {
          id: "S5",
          iccid: "...9938",
          provider: "Reliance Jio",
          assignedCompany: "Astra Biotech",
          status: "Active",
          concurrentLimit: 15,
          costPerMin: 0.3,
          monthlyBase: 1200,
        },
      ]);
      setLoading(false);
    }, 600);
  }, []);

  const toggleStatus = (id: string) => {
    setSims((prev) =>
      prev.map((sim) => {
        if (sim.id === id) {
          const nextStatus = sim.status === "Active" ? "Paused" : "Active";
          return { ...sim, status: nextStatus as any };
        }
        return sim;
      }),
    );
    // Logic for logging the action would go here
  };

  return (
    <div className="w-full p-6 lg:p-10 bg-white min-h-screen text-slate-900">
      {/* Header & Meta Stats */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-10 w-full">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">SIM Lifecycle</h1>
          <p className="text-slate-500 mt-1 font-medium">
            Manage hardware allocation, call concurrency, and cost centers.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 w-full xl:w-auto">
          <div className="bg-white border border-slate-200 px-6 py-3 rounded-2xl shadow-sm flex items-center gap-4 flex-1 xl:flex-none">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <PhoneForwarded size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Global Capacity
              </p>
              <p className="text-xl font-black text-slate-800">
                420{" "}
                <span className="text-xs font-medium text-slate-400">
                  Concurrent
                </span>
              </p>
            </div>
          </div>
          <button className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
            <Plus size={18} />
            Bulk Import SIMs
          </button>
        </div>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 w-full">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by ICCID, Provider, or Company..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-blue-500/5 transition-all outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all">
            <Filter size={18} /> Filters
          </button>
          <button className="px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all">
            <History size={18} /> Audit Log
          </button>
        </div>
      </div>

      {/* Main SIM Table */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden w-full">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">
                  SIM Identity
                </th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Assignment
                </th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">
                  Lifecycle Status
                </th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">
                  Concurrent Limits
                </th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Cost Indicators
                </th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sims.map((sim) => (
                <tr
                  key={sim.id}
                  className="hover:bg-slate-50/30 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <Cpu size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {sim.provider}
                        </p>
                        <p className="text-xs text-slate-400 font-mono">
                          ICCID: {sim.iccid}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-600">
                      {sim.assignedCompany}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col items-center gap-2">
                      <StatusChip status={sim.status} />
                      <button
                        onClick={() => toggleStatus(sim.id)}
                        className="text-slate-300 hover:text-blue-600 transition-colors"
                      >
                        {sim.status === "Active" ? (
                          <ToggleRight size={28} className="text-blue-600" />
                        ) : (
                          <ToggleLeft size={28} />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-3">
                        <button className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 font-bold">
                          -
                        </button>
                        <span className="text-lg font-black text-slate-800 w-8 text-center">
                          {sim.concurrentLimit}
                        </span>
                        <button className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 font-bold">
                          +
                        </button>
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold mt-1 uppercase">
                        Max Calls
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-700">
                        ₹{sim.costPerMin.toFixed(2)}
                        <span className="text-[10px] text-slate-400 ml-1">
                          /min
                        </span>
                      </p>
                      <p className="text-[10px] text-slate-400 font-medium italic">
                        Base: ₹{sim.monthlyBase}/mo
                      </p>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-400 transition-all hover:text-slate-900"
                        title="Transfer SIM"
                      >
                        <ArrowRightLeft size={18} />
                      </button>
                      <button className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-400 transition-all hover:text-slate-900">
                        <Settings2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusChip({ status }: { status: SIM["status"] }) {
  const configs = {
    Active: {
      icon: <CheckCircle2 size={12} />,
      className: "bg-green-50 text-green-700 border-green-100",
    },
    Paused: {
      icon: <AlertCircle size={12} />,
      className: "bg-orange-50 text-orange-700 border-orange-100",
    },
    Blocked: {
      icon: <ShieldAlert size={12} />,
      className: "bg-red-50 text-red-700 border-red-100",
    },
    Pending: {
      icon: <History size={12} />,
      className: "bg-slate-100 text-slate-600 border-slate-200",
    },
  };

  const config = configs[status];

  return (
    <span
      className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border flex items-center gap-1.5 ${config.className}`}
    >
      {config.icon}
      {status}
    </span>
  );
}
