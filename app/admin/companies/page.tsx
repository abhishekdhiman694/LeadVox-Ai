"use client";

import React, { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Filter,
  MoreVertical,
  Users,
  Cpu,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

interface Company {
  id: string;
  name: string;
  status: "Active" | "Onboarding" | "Suspended" | "Limit Reached";
  teamsCount: number;
  simsUsed: number;
  simLimit: number;
  monthlyLimit: number;
  lastActive: string;
}

export default function CompaniesManagement() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating API call
    setTimeout(() => {
      setCompanies([
        {
          id: "1",
          name: "Astra Biotech",
          status: "Active",
          teamsCount: 12,
          simsUsed: 450,
          simLimit: 500,
          monthlyLimit: 150000,
          lastActive: "2 mins ago",
        },
        {
          id: "2",
          name: "Nexus Pharma",
          status: "Limit Reached",
          teamsCount: 8,
          simsUsed: 200,
          simLimit: 200,
          monthlyLimit: 85000,
          lastActive: "1 hour ago",
        },
        {
          id: "3",
          name: "Global Health Co",
          status: "Onboarding",
          teamsCount: 2,
          simsUsed: 10,
          simLimit: 50,
          monthlyLimit: 25000,
          lastActive: "Pending",
        },
        {
          id: "4",
          name: "Zenith Labs",
          status: "Active",
          teamsCount: 24,
          simsUsed: 890,
          simLimit: 1200,
          monthlyLimit: 500000,
          lastActive: "Just now",
        },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  return (
    <div className="p-6 lg:p-10 bg-white min-h-screen text-slate-900">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Partner Companies
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Manage regional onboarding and allocation limits.
          </p>
        </div>
        <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-md shadow-blue-100">
          <Plus size={18} />
          Onboard New Company
        </button>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search companies by name or ID..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all">
          <Filter size={18} />
          Filter
        </button>
      </div>

      {/* Table Card */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Company Details
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Teams
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  SIM Allocation
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Usage Limit
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {companies.map((company) => (
                <tr
                  key={company.id}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center font-bold text-blue-600 text-sm">
                        {company.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">
                          {company.name}
                        </p>
                        <p className="text-xs text-slate-400 font-medium">
                          ID: CMP-{company.id}240
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={company.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Users size={14} />
                      <span className="text-sm font-semibold">
                        {company.teamsCount}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full max-w-[140px]">
                      <div className="flex justify-between mb-1.5">
                        <span className="text-[10px] font-bold text-slate-500">
                          {company.simsUsed} / {company.simLimit}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">
                          {Math.round(
                            (company.simsUsed / company.simLimit) * 100,
                          )}
                          %
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${getProgressBarColor(company.simsUsed, company.simLimit)}`}
                          style={{
                            width: `${(company.simsUsed / company.simLimit) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">
                    ₹{company.monthlyLimit.toLocaleString()}
                    <p className="text-[10px] text-slate-400 font-normal mt-0.5">
                      Monthly Cap
                    </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
                        title="Company Settings"
                      >
                        <ShieldCheck size={18} />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                        <MoreVertical size={18} />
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

function StatusBadge({ status }: { status: Company["status"] }) {
  const styles = {
    Active: "bg-green-50 text-green-700 border-green-100",
    Onboarding: "bg-blue-50 text-blue-700 border-blue-100",
    Suspended: "bg-slate-100 text-slate-600 border-slate-200",
    "Limit Reached": "bg-orange-50 text-orange-700 border-orange-100",
  };

  return (
    <span
      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function getProgressBarColor(used: number, limit: number) {
  const ratio = used / limit;
  if (ratio >= 0.9) return "bg-orange-500";
  if (ratio >= 0.7) return "bg-blue-500";
  return "bg-green-500";
}
