"use client";

import React, { useEffect, useState } from "react";
import { 
  ShieldAlert, 
  ShieldCheck, 
  FileWarning, 
  UserCheck, 
  Clock, 
  AlertTriangle, 
  ChevronRight, 
  MailWarning,
  Search,
  Filter,
  History,
  SendHorizontal
} from "lucide-react";

interface ComplianceIssue {
  id: string;
  companyName: string;
  riskLevel: "Critical" | "High" | "Medium" | "Low";
  missingConsents: number;
  policyViolations: number;
  lastAudit: string;
  status: "Under Review" | "Action Required" | "Compliant";
}

export default function ComplianceStatus() {
  const [issues, setIssues] = useState<ComplianceIssue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIssues([
        { id: "1", companyName: "Astra Biotech", riskLevel: "Critical", missingConsents: 124, policyViolations: 3, lastAudit: "2 days ago", status: "Action Required" },
        { id: "2", companyName: "Nexus Pharma", riskLevel: "Medium", missingConsents: 12, policyViolations: 0, lastAudit: "1 week ago", status: "Under Review" },
        { id: "3", companyName: "Zenith Labs", riskLevel: "Low", missingConsents: 0, policyViolations: 0, lastAudit: "Just now", status: "Compliant" },
        { id: "4", companyName: "Global Health", riskLevel: "High", missingConsents: 85, policyViolations: 1, lastAudit: "5 days ago", status: "Action Required" },
      ]);
      setLoading(false);
    }, 600);
  }, []);

  return (
    <div className="w-full p-6 lg:p-10 bg-white min-h-screen text-slate-900">
      {/* Header Section */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-10 w-full">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Compliance & Risk</h1>
          <p className="text-slate-500 mt-1 font-medium">Monitoring policy adherence and consent lifecycles across regional entities.</p>
        </div>
        
        <div className="flex gap-3 w-full xl:w-auto">
          <button className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <History size={18} /> Audit Trail
          </button>
          <button className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg">
            <ShieldCheck size={18} /> Global Policy Update
          </button>
        </div>
      </div>

      {/* Intervention Pulse */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full">
        <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-[10px] font-bold text-rose-600 uppercase tracking-widest mb-1">Critical Risks</p>
            <h2 className="text-3xl font-black text-rose-700 tracking-tight">02</h2>
            <p className="text-xs text-rose-600/80 mt-2 font-medium">Immediate intervention required for regional compliance.</p>
          </div>
          <ShieldAlert className="absolute -right-4 -bottom-4 text-rose-100 w-24 h-24" />
        </div>

        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-1">Missing Consents</p>
            <h2 className="text-3xl font-black text-amber-700 tracking-tight">209</h2>
            <p className="text-xs text-amber-600/80 mt-2 font-medium">Aggregated across 4 partner companies.</p>
          </div>
          <FileWarning className="absolute -right-4 -bottom-4 text-amber-100 w-24 h-24" />
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Regional Health Score</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">94%</h2>
            <span className="text-xs font-bold text-emerald-600">Secure</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full mt-4">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '94%' }} />
          </div>
        </div>
      </div>

      {/* Main Monitoring Table */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden w-full">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold">Company Compliance Logs</h3>
            <span className="bg-slate-100 text-slate-500 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Metadata Only</span>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Filter by company..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/30">
                <th className="px-8 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Entity</th>
                <th className="px-8 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Risk Factor</th>
                <th className="px-8 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center">Missing Consents</th>
                <th className="px-8 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center">Policy Violations</th>
                <th className="px-8 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Last Audit</th>
                <th className="px-8 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">Early Intervention</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {issues.map((item) => (
                <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-6">
                    <p className="font-bold text-slate-900 text-sm">{item.companyName}</p>
                    <p className="text-[10px] text-slate-400 font-medium">Regional ID: {item.id}00-LX</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${
                      item.riskLevel === 'Critical' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                      item.riskLevel === 'High' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                      'bg-blue-50 text-blue-700 border-blue-100'
                    }`}>
                      <AlertTriangle size={12} />
                      {item.riskLevel}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className={`text-sm font-bold ${item.missingConsents > 50 ? 'text-amber-600' : 'text-slate-600'}`}>
                      {item.missingConsents}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className={`text-sm font-bold ${item.policyViolations > 0 ? 'text-rose-600' : 'text-slate-600'}`}>
                      {item.policyViolations}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                      <Clock size={14} />
                      {item.lastAudit}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">
                        <MailWarning size={14} />
                        Notify Admin
                      </button>
                      <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Intervention Logic Placeholder */}
      <div className="mt-8 bg-blue-600 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-100">
        <div className="flex items-center gap-6">
          <div className="p-4 bg-blue-500/50 rounded-2xl border border-blue-400/30">
            <UserCheck size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold italic">Standard Intervention Protocol</h3>
            <p className="text-blue-100 text-sm mt-1">Found missing consents? Trigger a regional notification to partner managers.</p>
          </div>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-50 transition-all shadow-lg">
          <SendHorizontal size={18} />
          Trigger Global Reminder
        </button>
      </div>
    </div>
  );
}