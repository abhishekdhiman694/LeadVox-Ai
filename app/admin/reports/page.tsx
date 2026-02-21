"use client";

import React, { useState, useEffect } from "react";
import {
  FileDown,
  FileSpreadsheet,
  FileText,
  Filter,
  Calendar,
  Search,
  History,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ArrowRight,
  RefreshCw,
  MoreHorizontal,
} from "lucide-react";

interface ReportLog {
  id: string;
  name: string;
  type: string;
  generatedAt: string;
  size: string;
  status: "Completed" | "Processing" | "Failed";
}

export default function AdminReports() {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("templates");

  const exportHistory: ReportLog[] = [
    {
      id: "R-882",
      name: "Q4_Regional_Usage_Summary",
      type: "CSV",
      generatedAt: "2 hours ago",
      size: "1.2 MB",
      status: "Completed",
    },
    {
      id: "R-881",
      name: "Jan_SIM_Inventory_Audit",
      type: "XLSX",
      generatedAt: "Yesterday",
      size: "850 KB",
      status: "Completed",
    },
    {
      id: "R-880",
      name: "Compliance_Risk_Assessment",
      type: "PDF",
      generatedAt: "3 days ago",
      size: "4.4 MB",
      status: "Completed",
    },
  ];

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="w-full p-6 lg:p-10 bg-white min-h-screen text-slate-900">
      {/* Header Section */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-10 w-full">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Reporting Engine
          </h1>
          <p className="text-slate-500 mt-1 font-medium italic flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-500" />
            Compliance-Safe Export: All PII and call content are automatically
            redacted.
          </p>
        </div>

        <div className="flex gap-3 w-full xl:w-auto">
          <button className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Clock size={18} /> Schedule Recurring
          </button>
          <button className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
            <FileDown size={18} /> Instant Metadata Dump
          </button>
        </div>
      </div>

      {/* Report Templates Grid */}
      <div className="mb-10 w-full">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-6">
          Standard Templates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
          <TemplateCard
            title="SIM Lifecycle Audit"
            desc="Status changes, assignment history, and ICCID metadata."
            icon={<FileSpreadsheet className="text-blue-600" />}
          />
          <TemplateCard
            title="Financial Reconciliation"
            desc="Monthly cost breakdown per entity including 18% GST."
            icon={<FileText className="text-emerald-600" />}
          />
          <TemplateCard
            title="Operational Metadata"
            desc="Total call volumes, failure rates, and retry counts."
            icon={<RefreshCw className="text-indigo-600" />}
          />
          <TemplateCard
            title="Compliance Snapshot"
            desc="Missing consent counts and regional policy adherence."
            icon={<ShieldCheck className="text-rose-600" />}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 2xl:grid-cols-3 gap-8 w-full">
        {/* Generator Filters */}
        <div className="2xl:col-span-1 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm h-fit">
          <h3 className="text-lg font-bold mb-6">Custom Report Generator</h3>
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                Partner Selection
              </label>
              <select className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none">
                <option>All Regional Partners</option>
                <option>Astra Biotech</option>
                <option>Nexus Pharma</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                Export Format
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["CSV", "XLSX", "PDF"].map((fmt) => (
                  <button
                    key={fmt}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${fmt === "CSV" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={handleGenerate}
              className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-md ${loading ? "bg-slate-100 text-slate-400" : "bg-slate-900 text-white hover:bg-slate-800"}`}
            >
              {loading ? (
                <RefreshCw className="animate-spin" size={18} />
              ) : (
                <FileDown size={18} />
              )}
              {loading ? "Preparing Metadata..." : "Generate Report"}
            </button>
          </div>
        </div>

        {/* Report History & Preview Table */}
        <div className="2xl:col-span-2 space-y-8">
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History size={18} className="text-slate-400" />
                <h3 className="font-bold text-slate-900">
                  Recent Generation Log
                </h3>
              </div>
              <button className="text-xs font-bold text-blue-600 hover:underline">
                Refresh List
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Report Name
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Type
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Status
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Date
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {exportHistory.map((log) => (
                    <tr
                      key={log.id}
                      className="hover:bg-slate-50/30 transition-colors"
                    >
                      <td className="px-6 py-5">
                        <p className="text-sm font-bold text-slate-900">
                          {log.name}
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium">
                          Ref: {log.id}
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-black text-slate-500">
                          {log.type}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
                          <CheckCircle2 size={14} /> {log.status}
                        </div>
                      </td>
                      <td className="px-6 py-5 text-slate-500 text-xs font-medium">
                        {log.generatedAt}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                          <FileDown size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Compliance Verification Note */}
          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-blue-900 font-bold">
                Metadata Isolation Policy
              </h4>
              <p className="text-blue-700/80 text-sm mt-1 leading-relaxed">
                The report engine utilizes an isolation layer that prevents
                access to the conversational database. Generated reports only
                contain{" "}
                <strong>
                  aggregate counts, timestamps, and system status codes.
                </strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TemplateCard({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all group cursor-pointer">
      <div className="p-3 bg-slate-50 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h4>
      <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
        {desc}
      </p>
      <div className="flex items-center gap-1 text-[10px] font-black text-blue-600 uppercase tracking-widest">
        Select Template <ArrowRight size={12} />
      </div>
    </div>
  );
}
