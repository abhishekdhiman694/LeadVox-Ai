"use client";

import React, { useState } from "react";
import {
  Wrench,
  Snowflake,
  AlertCircle,
  Clock,
  Activity,
  ShieldCheck,
  RefreshCcw,
  Users,
  HardDrive,
  ChevronRight,
  Timer,
  Info,
} from "lucide-react";

// --- Mock Stability Data ---
const ACTIVE_INCIDENTS = [
  {
    id: "INC-441",
    service: "Telecom Gateway (AP-South)",
    status: "Investigating",
    impact: "Moderate",
    elapsed: "22m",
  },
];

const PLANNED_MAINTENANCE = [
  {
    id: "MNT-902",
    task: "Core DB Schema Migration",
    scope: "Global",
    date: "Jan 28, 2026",
    duration: "45 min",
    risk: "High",
  },
  {
    id: "MNT-884",
    task: "AI Inference Cache Purge",
    scope: "EU-West-1",
    date: "Jan 30, 2026",
    duration: "10 min",
    risk: "Low",
  },
];

export default function MaintenanceFailSafe() {
  const [isSystemFrozen, setIsSystemFrozen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-8 font-sans">
      {/* STABILITY HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-slate-100 border border-slate-200 rounded-lg">
              <Wrench className="w-6 h-6 text-slate-600" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">
              Stability & Fail-Safe
            </h1>
          </div>
          <p className="text-slate-500 font-medium flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" />
            Platform Status:{" "}
            <span className="text-emerald-600 font-bold uppercase tracking-wider">
              Operational
            </span>
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setIsSystemFrozen(!isSystemFrozen)}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-sm uppercase transition-all shadow-sm border ${
              isSystemFrozen
                ? "bg-blue-600 text-white border-blue-700 shadow-blue-200"
                : "bg-white text-blue-600 border-blue-200 hover:bg-blue-50"
            }`}
          >
            <Snowflake
              className={`w-5 h-5 ${isSystemFrozen ? "animate-pulse" : ""}`}
            />
            {isSystemFrozen ? "System Frozen" : "Freeze Configuration"}
          </button>
        </div>
      </header>

      {/* SYSTEM FREEZE WARNING */}
      {isSystemFrozen && (
        <div className="mb-8 p-6 bg-blue-50 border-2 border-blue-100 rounded-3xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Info className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="text-blue-900 font-bold uppercase text-sm tracking-wide">
                Configuration Freeze Active
              </h3>
              <p className="text-blue-700 text-xs">
                All Administrative changes, API Key rotations, and Tenant
                onboardings are temporarily suspended.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* INCIDENT & IMPACT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* ACTIVE INCIDENTS */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-500" /> Ongoing
                Service Friction
              </h2>
              <span className="text-[10px] font-bold text-slate-400 font-mono">
                LIVE_INCIDENT_FEED
              </span>
            </div>

            <div className="p-2">
              {ACTIVE_INCIDENTS.length > 0 ? (
                ACTIVE_INCIDENTS.map((inc) => (
                  <div
                    key={inc.id}
                    className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-slate-50 rounded-2xl transition-all"
                  >
                    <div className="flex gap-4">
                      <div className="w-1 bg-rose-500 rounded-full" />
                      <div>
                        <p className="text-xs font-mono text-slate-400 uppercase tracking-tighter mb-1">
                          {inc.id} // {inc.service}
                        </p>
                        <h4 className="font-bold text-slate-900">
                          {inc.status}
                        </h4>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-center">
                        <p className="text-[10px] uppercase font-black text-slate-400">
                          Impact
                        </p>
                        <p className="text-xs font-bold text-rose-600">
                          {inc.impact}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] uppercase font-black text-slate-400">
                          Duration
                        </p>
                        <p className="text-xs font-mono font-bold text-slate-900">
                          {inc.elapsed}
                        </p>
                      </div>
                      <button className="p-2 border border-slate-200 rounded-xl hover:bg-white hover:shadow-sm transition-all text-slate-400 hover:text-indigo-600">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center">
                  <ShieldCheck className="w-12 h-12 text-emerald-100 mx-auto mb-4" />
                  <p className="text-sm text-slate-400 font-medium">
                    No active infrastructure incidents detected.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* PLANNED MAINTENANCE */}
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-500" /> Maintenance
                Schedule
              </h2>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-100">
                  <th className="px-8 py-4">Operation</th>
                  <th className="px-8 py-4">Blast Radius</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {PLANNED_MAINTENANCE.map((mnt) => (
                  <tr
                    key={mnt.id}
                    className="group hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-8 py-5">
                      <p className="text-sm font-bold text-slate-800">
                        {mnt.task}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase font-mono">
                        {mnt.date} • {mnt.duration}
                      </p>
                    </td>
                    <td className="px-8 py-5">
                      <span
                        className={`px-2 py-1 rounded text-[10px] font-black uppercase ${
                          mnt.scope === "Global"
                            ? "bg-amber-50 text-amber-700 border border-amber-100"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {mnt.scope}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="text-xs font-black text-indigo-600 uppercase hover:underline">
                        Review Protocol
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT COLUMN: FAIL-SAFE & ROLLBACK CONTROLS */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-2">
                <RefreshCcw className="w-5 h-5 text-indigo-600" /> Rollback
                Behavior
              </h2>

              <div className="space-y-6">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                  <h4 className="text-[10px] font-black text-slate-500 uppercase mb-2">
                    Auto-Rollback Policy
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    If health checks fail for{" "}
                    <span className="text-slate-900 font-bold underline decoration-indigo-300 underline-offset-2">
                      120s
                    </span>{" "}
                    post-deployment, system will automatically restore{" "}
                    <strong>Snapshot_2026_01_25_v4</strong>.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-tighter">
                    <span>Active Deployment</span>
                    <span className="text-emerald-600">Stable</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
                    <div className="h-full bg-emerald-500 w-[70%]" />
                    <div className="h-full bg-indigo-200 w-[30%] opacity-50" />
                  </div>
                </div>

                <button className="w-full py-4 bg-rose-50 text-rose-700 border border-rose-100 rounded-2xl text-xs font-black uppercase hover:bg-rose-100 transition-all flex items-center justify-center gap-2 shadow-sm">
                  <Timer className="w-4 h-4" /> Trigger Manual Failover
                </button>
              </div>
            </div>
          </div>

          {/* IMPACT METRICS */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl">
            <h3 className="text-xs font-black uppercase tracking-widest mb-6 opacity-70">
              Infrastructure Density
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                <Users className="w-5 h-5 mx-auto mb-2 opacity-50" />
                <p className="text-xl font-black italic">4.2k</p>
                <p className="text-[9px] uppercase font-bold opacity-40">
                  Active Orgs
                </p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                <HardDrive className="w-5 h-5 mx-auto mb-2 opacity-50" />
                <p className="text-xl font-black italic">18</p>
                <p className="text-[9px] uppercase font-bold opacity-40">
                  Regional Clusters
                </p>
              </div>
            </div>
            <p className="text-[10px] text-white/40 mt-6 leading-relaxed italic text-center">
              "Fail-safe operations in Global scope will affect all 4.2k
              organizations simultaneously."
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER AUDIT */}
      <footer className="mt-12 flex justify-between items-center pt-6 border-t border-slate-200">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              DR Sites: Hot/Sync
            </span>
          </div>
        </div>
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
          Last Failover Test: 2026-01-20 // PASSED
        </p>
      </footer>
    </div>
  );
}
