"use client";

import React from "react";
import {
  ShieldCheck,
  Gavel,
  FileSearch,
  History,
  Scale,
  Lock,
  AlertOctagon,
  FileText,
  Clock,
  Download,
  Fingerprint,
  ChevronRight,
  DatabaseZap,
} from "lucide-react";

// --- Mock Metadata ---
const ACTIVE_AUDITS = [
  {
    id: "AUD-2026-004",
    authority: "Federal Health Regulator",
    scope: "Regional Data Residency",
    status: "In Progress",
    started: "2026-01-12",
  },
  {
    id: "AUD-2026-009",
    authority: "Internal Legal Council",
    scope: "AI Decision Logic Trace",
    status: "Pending Review",
    started: "2026-01-20",
  },
];

const COMPLIANCE_VIOLATIONS = [
  {
    id: "VIO-882",
    type: "Unauthorized Access Attempt",
    severity: "Critical",
    timestamp: "2026-01-25 14:02:11",
    region: "EU-WEST-1",
  },
  {
    id: "VIO-901",
    type: "Retention Policy Bypass",
    severity: "Warning",
    timestamp: "2026-01-25 10:45:00",
    region: "US-EAST-1",
  },
];

export default function ComplianceLegal() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-8 font-sans">
      {/* AUTHORITATIVE HEADER */}
      <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-10 border-b border-slate-200 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-slate-900 rounded-lg shadow-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">
              Compliance & Legal Node
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-slate-500 font-medium flex items-center gap-2">
              <Fingerprint className="w-4 h-4" />
              System Integrity Verified:{" "}
              <span className="font-mono text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                SHA-256: 8f2e...4a1b
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-slate-200 rounded-xl text-sm font-black text-slate-700 hover:border-slate-400 transition-all">
            <FileText className="w-4 h-4" /> Evidence Vault
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 rounded-xl text-sm font-black text-white hover:bg-slate-800 transition-all shadow-lg">
            <Download className="w-4 h-4" /> Export Statutory Report
          </button>
        </div>
      </header>

      {/* KPI GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border-2 border-slate-100 p-6 rounded-2xl shadow-sm hover:border-indigo-200 transition-colors">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-2">
            <Gavel className="w-3 h-3" /> Active Audits
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">04</span>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 rounded-full">
              External
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-slate-100 p-6 rounded-2xl shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-2">
            <History className="w-3 h-3" /> Evidence Logs
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">1.2M</span>
            <span className="text-xs font-bold text-slate-500 italic">
              Immutable
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-slate-100 p-6 rounded-2xl shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-2">
            <Lock className="w-3 h-3" /> Access Approvals
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">42</span>
            <span className="text-xs font-bold text-emerald-600">
              Secure Sessions
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-slate-100 p-6 rounded-2xl shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-2">
            <AlertOctagon className="w-3 h-3" /> Risk Violations
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-rose-600">02</span>
            <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 rounded-full">
              Critical
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: ACTIVE AUDITS & RETENTION */}
        <div className="lg:col-span-2 space-y-8">
          {/* GOVERNMENT AUDIT READINESS TABLE */}
          <section className="bg-white border-2 border-slate-200 rounded-3xl overflow-hidden shadow-sm">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 uppercase tracking-tight">
                <FileSearch className="w-5 h-5 text-indigo-600" /> Statutory
                Audit Queue
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase font-black tracking-widest text-slate-400 bg-slate-50/30">
                    <th className="px-8 py-4">Audit Identity</th>
                    <th className="px-8 py-4">Governing Authority</th>
                    <th className="px-8 py-4">Subject Scope</th>
                    <th className="px-8 py-4">Timeline</th>
                    <th className="px-8 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ACTIVE_AUDITS.map((audit) => (
                    <tr
                      key={audit.id}
                      className="hover:bg-slate-50 transition-colors cursor-pointer group"
                    >
                      <td className="px-8 py-5 font-mono text-xs font-bold text-indigo-600">
                        {audit.id}
                      </td>
                      <td className="px-8 py-5 font-bold text-slate-800">
                        {audit.authority}
                      </td>
                      <td className="px-8 py-5 text-sm text-slate-500 font-medium">
                        {audit.scope}
                      </td>
                      <td className="px-8 py-5 text-xs text-slate-400 font-mono italic">
                        {audit.started}
                      </td>
                      <td className="px-8 py-5">
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                            audit.status === "In Progress"
                              ? "bg-indigo-50 text-indigo-600"
                              : "bg-amber-50 text-amber-600"
                          }`}
                        >
                          {audit.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* DATA RETENTION POLICY ENFORCEMENT */}
          <section className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                <DatabaseZap className="w-5 h-5 text-rose-500" /> Retention
                Thresholds
              </h2>
              <button className="text-xs font-bold text-indigo-600 hover:underline">
                Edit Policy
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  label: "Metadata Logs",
                  period: "7 Years",
                  progress: 85,
                  color: "bg-indigo-500",
                },
                {
                  label: "Audit Recordings",
                  period: "3 Years",
                  progress: 42,
                  color: "bg-slate-800",
                },
                {
                  label: "Identity Proofs",
                  period: "10 Years",
                  progress: 12,
                  color: "bg-emerald-500",
                },
              ].map((policy) => (
                <div
                  key={policy.label}
                  className="p-4 bg-slate-50 rounded-2xl border border-slate-100"
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-[10px] font-black text-slate-500 uppercase">
                      {policy.label}
                    </span>
                    <span className="text-[10px] font-bold text-slate-900">
                      {policy.period}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${policy.color}`}
                      style={{ width: `${policy.progress}%` }}
                    />
                  </div>
                  <p className="text-[9px] text-slate-400 mt-2 italic uppercase">
                    Capacity: {policy.progress}% Reached
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: VIOLATIONS & ANOMALIES */}
        <div className="space-y-6">
          <section className="bg-white border-2 border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <AlertOctagon className="w-5 h-5 text-rose-600" />
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">
                Compliance Alerts
              </h2>
            </div>
            <div className="space-y-4">
              {COMPLIANCE_VIOLATIONS.map((vio) => (
                <div
                  key={vio.id}
                  className="p-4 border border-slate-100 rounded-2xl bg-[#FFFBFB] hover:border-rose-200 transition-all"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span
                      className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                        vio.severity === "Critical"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {vio.severity}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {vio.id}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-800 mb-1">
                    {vio.type}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium mb-3 flex items-center gap-1 uppercase">
                    <Clock className="w-3 h-3" /> {vio.timestamp}
                  </p>
                  <div className="flex justify-between items-center pt-3 border-t border-rose-50/50">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      {vio.region}
                    </span>
                    <button className="text-[10px] font-black text-indigo-600 uppercase flex items-center">
                      Review <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-indigo-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
            <Scale className="absolute -right-4 -bottom-4 w-32 h-32 text-indigo-800 opacity-50" />
            <div className="relative z-10">
              <h3 className="text-sm font-black uppercase tracking-widest mb-4 opacity-80">
                Legal Quick Action
              </h3>
              <p className="text-xs leading-relaxed mb-6 opacity-90">
                Initiate a global{" "}
                <span className="font-bold underline">Legal Hold</span> on
                specific tenant metadata for pending litigation.
              </p>
              <button className="w-full py-3 bg-white text-indigo-900 rounded-xl text-xs font-black uppercase hover:bg-indigo-50 transition-colors shadow-lg">
                Activate Legal Hold
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-12 flex justify-between items-center text-[10px] uppercase font-black tracking-widest text-slate-400">
        <div className="flex gap-6">
          <span>GDPR / HIPAA Compliant Node</span>
          <span>Audit Trail Verifier v4.0</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          Regulatory Feed: Synchronized
        </div>
      </footer>
    </div>
  );
}
