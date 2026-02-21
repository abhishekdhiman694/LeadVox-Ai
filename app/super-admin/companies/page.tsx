'use client';

import React, { useState } from "react";
import {
  ShieldCheck,
  Building2,
  MapPin,
  Cpu,
  FileText,
  Lock,
  Search,
  Download,
  Filter,
  AlertOctagon,
  ChevronRight,
  Info,
} from "lucide-react";

// --- Mock Registry Data ---
const COMPANY_REGISTRY = [
  {
    id: "REG-99210",
    name: "Astra-Bio Logistics",
    region: "EU-Central (Germany)",
    tenant: "EuroMed Partners",
    sims: 1205,
    compliance: "Certified",
    status: "Active",
  },
  {
    id: "REG-88142",
    name: "Global Health Labs",
    region: "US-East (Virginia)",
    tenant: "Americas Pharma-Ops",
    sims: 450,
    compliance: "Pending",
    status: "Active",
  },
  {
    id: "REG-77301",
    name: "Nippon Pharma Group",
    region: "AP-North (Tokyo)",
    tenant: "APAC Regulatory",
    sims: 3200,
    compliance: "Certified",
    status: "Restricted",
  },
  {
    id: "REG-66492",
    name: "Can-Med Systems",
    region: "CA-Central (Toronto)",
    tenant: "Americas Pharma-Ops",
    sims: 88,
    compliance: "Critical",
    status: "Frozen",
  },
  {
    id: "REG-55109",
    name: "Zurich Bio-Research",
    region: "EU-Central (Zurich)",
    tenant: "EuroMed Partners",
    sims: 512,
    compliance: "Certified",
    status: "Active",
  },
];

const StatusBadge = ({ type, label }: { type: string; label: string }) => {
  const styles: Record<string, string> = {
    Active: "bg-emerald-50 text-emerald-700 border-emerald-100",
    Frozen: "bg-slate-100 text-slate-600 border-slate-200",
    Restricted: "bg-amber-50 text-amber-700 border-amber-100",
    Certified: "text-blue-600",
    Critical: "text-rose-600 font-bold",
    Pending: "text-slate-400",
  };

  return (
    <span
      className={`px-2.5 py-1 rounded text-[11px] font-semibold border uppercase tracking-wider ${styles[label] || styles[type]}`}
    >
      {label}
    </span>
  );
};

export default function CompanyRegistryPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans p-8">
      {/* Registry Header */}
      <header className="mx-auto mb-10 border-b border-slate-100 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">
                Compliance Oversight
              </span>
            </div>
            <h1 className="text-3xl font-light text-slate-900 tracking-tight">
              Global <span className="font-bold">Entity Registry</span>
            </h1>
            <p className="text-slate-500 mt-2 max-w-2xl text-sm leading-relaxed">
              Read-only authoritative index of pharma organizations. This
              registry provides visibility into infrastructure allocation and
              compliance status for regulatory auditing.
            </p>
          </div>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              <Download className="w-4 h-4 text-slate-400" />
              Export Manifest
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
              <AlertOctagon className="w-4 h-4" />
              Emergency Lockdown
            </button>
          </div>
        </div>
      </header>

      {/* Control Bar */}
      <div className="  mx-auto mb-6 flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Registry ID or Company Name..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm text-slate-600 hover:border-slate-300">
            <Filter className="w-4 h-4" />
            Regions
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm text-slate-600 hover:border-slate-300">
            Compliance Level
          </button>
        </div>
      </div>

      {/* Registry Table */}
      <div className="  mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200">
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Registry Identity
              </th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Administrative Node
              </th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center">
                SIM Allocation
              </th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Compliance Health
              </th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Op. Status
              </th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COMPANY_REGISTRY.map((company) => (
              <tr
                key={company.id}
                className="hover:bg-slate-50/50 transition-colors group"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-lg text-slate-400 group-hover:bg-white group-hover:text-blue-600 transition-colors">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">
                        {company.name}
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase">
                        {company.id}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-700">
                      {company.tenant}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {company.region}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full">
                    <Cpu className="w-3 h-3 text-slate-400" />
                    <span className="text-sm font-mono font-bold text-slate-700">
                      {company.sims.toLocaleString()}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <StatusBadge type="compliance" label={company.compliance} />
                    {company.compliance === "Critical" && (
                      <div className="animate-pulse h-2 w-2 rounded-full bg-rose-500" />
                    )}
                  </div>
                </td>
                <td className="px-6 py-5">
                  <StatusBadge type="status" label={company.status} />
                </td>
                <td className="px-6 py-5 text-right">
                  <button
                    className="p-2 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="View Audit Ledger"
                  >
                    <FileText className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State / Footer */}
        <div className="bg-slate-50/50 p-4 border-t border-slate-200 flex justify-between items-center">
          <span className="text-xs text-slate-500 font-medium">
            Showing {COMPANY_REGISTRY.length} registered pharma entities
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase font-bold tracking-tighter">
              <Lock className="w-3 h-3" /> Encrypted Index
            </div>
            <div className="h-4 w-[1px] bg-slate-200" />
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter italic">
              Last Global Refresh: 14:02:10 UTC
            </span>
          </div>
        </div>
      </div>

      {/* Regulatory Notice Footer */}
      <div className="  mx-auto mt-8 p-4 border border-dashed border-slate-200 rounded-xl flex gap-4 items-start bg-slate-50/30">
        <Info className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
        <p className="text-[11px] text-slate-500 leading-relaxed">
          <strong>Notice:</strong> This interface is a high-level metadata index
          only. Pursuant to Data Privacy Protocols, access to operational data
          (calls, orders, transcripts, or personal identifying information) is
          strictly restricted to the Tenant Administrator of each respective
          organization. Super Admins may only intervene in the event of systemic
          compliance failure or legal mandate.
        </p>
      </div>
    </div>
  );
}
