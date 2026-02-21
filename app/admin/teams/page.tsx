"use client";

import React, { useEffect, useState } from "react";
import {
  Users,
  Globe2,
  Layers,
  Search,
  Filter,
  Plus,
  ChevronRight,
  Briefcase,
  MoreVertical,
  Activity,
} from "lucide-react";

interface Team {
  id: string;
  name: string;
  companyName: string;
  employeeCount: number;
  skills: string[];
  languages: string[];
  status: "Active" | "Idle" | "Training";
}

export default function TeamsManagement() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating API call for team metadata
    setTimeout(() => {
      setTeams([
        {
          id: "T1",
          name: "Oncology Specialists",
          companyName: "Astra Biotech",
          employeeCount: 42,
          skills: ["Patient Education", "Pharmacovigilance"],
          languages: ["English", "Hindi"],
          status: "Active",
        },
        {
          id: "T2",
          name: "Cardiology Outreach",
          companyName: "Nexus Pharma",
          employeeCount: 18,
          skills: ["Direct Sales", "Market Analysis"],
          languages: ["English", "Spanish"],
          status: "Training",
        },
        {
          id: "T3",
          name: "Rare Disease Support",
          companyName: "Astra Biotech",
          employeeCount: 12,
          skills: ["Complex Support", "Data Entry"],
          languages: ["English", "French", "German"],
          status: "Active",
        },
        {
          id: "T4",
          name: "General Wellness",
          companyName: "Zenith Labs",
          employeeCount: 120,
          skills: ["High-Volume Inbound", "CRM"],
          languages: ["English", "Hindi", "Bengali"],
          status: "Active",
        },
        {
          id: "T5",
          name: "Neurology Lead Gen",
          companyName: "Global Health Co",
          employeeCount: 25,
          skills: ["Consultative Selling"],
          languages: ["English"],
          status: "Idle",
        },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  return (
    <div className="w-full p-6 lg:p-10 bg-white min-h-screen text-slate-900">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 w-full">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Team Structure
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Overview of regional workforce distribution and capability tags.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full border border-green-100">
            <Activity size={14} />
            <span className="text-xs font-bold">
              217 Active Agents Across All Teams
            </span>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-md">
            <Plus size={18} />
            Create New Team
          </button>
        </div>
      </div>

      {/* Filter & Search Bar - Full Width */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8 w-full">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search teams, companies, or specific skillsets..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/5 transition-all"
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            <Filter size={18} />
            Filters
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            <Layers size={18} />
            Group by Company
          </button>
        </div>
      </div>

      {/* Team Cards Grid - Fluid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-64 bg-slate-100 animate-pulse rounded-2xl"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 w-full">
          {teams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      )}
    </div>
  );
}

function TeamCard({ team }: { team: Team }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all group flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <Briefcase size={20} />
        </div>
        <button className="text-slate-300 hover:text-slate-600 p-1">
          <MoreVertical size={20} />
        </button>
      </div>

      <div className="mb-4">
        <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
          {team.name}
        </h3>
        <p className="text-sm text-slate-500 font-medium flex items-center gap-1.5 mt-1">
          <Layers size={14} className="text-slate-400" />
          {team.companyName}
        </p>
      </div>

      <div className="flex items-center gap-4 mb-6 py-3 border-y border-slate-50">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Members
          </span>
          <span className="text-lg font-black text-slate-800">
            {team.employeeCount}
          </span>
        </div>
        <div className="h-8 w-[1px] bg-slate-100" />
        <div className="flex flex-col">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Status
          </span>
          <span
            className={`text-sm font-bold ${
              team.status === "Active"
                ? "text-green-600"
                : team.status === "Training"
                  ? "text-blue-600"
                  : "text-orange-600"
            }`}
          >
            {team.status}
          </span>
        </div>
      </div>

      <div className="space-y-4 flex-grow">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1">
            <Globe2 size={12} /> Languages
          </p>
          <div className="flex flex-wrap gap-1.5">
            {team.languages.map((lang) => (
              <span
                key={lang}
                className="px-2 py-0.5 bg-slate-50 text-slate-600 border border-slate-100 rounded text-[11px] font-bold italic"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
            Expertise Tags
          </p>
          <div className="flex flex-wrap gap-1.5">
            {team.skills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-[10px] font-bold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button className="w-full mt-6 flex items-center justify-center gap-2 py-2.5 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-900 hover:text-white transition-all">
        Team Configuration
        <ChevronRight size={14} />
      </button>
    </div>
  );
}
