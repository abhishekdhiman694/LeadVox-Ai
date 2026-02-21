"use client";

import React, { useState } from "react";
import {
  Building2,
  ShieldAlert,
  MoreVertical,
  Snowflake,
  Play,
  Settings2,
  Search,
  Filter,
  ArrowUpRight,
  Database,
  History,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// --- Types ---
interface Tenant {
  id: string;
  name: string;
  region: string;
  companyCount: number;
  usageCurrent: number;
  usageMax: number;
  complianceStatus: "Verified" | "Pending" | "Flagged";
  status: "Active" | "Frozen" | "Maintenance";
  lastActivity: string;
}

// --- Mock Data ---
const MOCK_TENANTS: Tenant[] = [
  {
    id: "T-8801",
    name: "EuroMed Partners",
    region: "EU-Central-1",
    companyCount: 420,
    usageCurrent: 82,
    usageMax: 100,
    complianceStatus: "Verified",
    status: "Active",
    lastActivity: "2 mins ago",
  },
  {
    id: "T-9214",
    name: "APAC Regulatory Systems",
    region: "AP-South-1",
    companyCount: 1240,
    usageCurrent: 96,
    usageMax: 100,
    complianceStatus: "Verified",
    status: "Active",
    lastActivity: "5 mins ago",
  },
  {
    id: "T-1042",
    name: "Americas Pharma-Ops",
    region: "US-East-1",
    companyCount: 88,
    usageCurrent: 12,
    usageMax: 500,
    complianceStatus: "Flagged",
    status: "Frozen",
    lastActivity: "14 hours ago",
  },
  {
    id: "T-5521",
    name: "Nordic Compliance Lab",
    region: "EU-North-1",
    companyCount: 15,
    usageCurrent: 5,
    usageMax: 50,
    complianceStatus: "Pending",
    status: "Maintenance",
    lastActivity: "Just now",
  },
];

export default function TenantGovernance() {
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [isActionModalOpen, setActionModalOpen] = useState(false);
  const [actionType, setActionType] = useState<
    "freeze" | "resume" | "limit" | null
  >(null);

  const openGuardModal = (
    tenant: Tenant,
    type: "freeze" | "resume" | "limit",
  ) => {
    setSelectedTenant(tenant);
    setActionType(type);
    setActionModalOpen(true);
  };

  const closeModal = () => {
    setActionModalOpen(false);
    setTimeout(() => {
      setSelectedTenant(null);
      setActionType(null);
    }, 300);
  };

  return (
    <div className="min-h-screen overflow-y-auto bg-white text-gray-900">
      <div className="p-5 sm:p-6 md:p-8 lg:p-10 max-w-[1920px] mx-auto">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Building2 className="text-red-600 w-7 h-7" />
              Tenant Governance
            </h1>
            <p className="text-gray-600 mt-1.5 text-sm md:text-base">
              Manage multi-tenant nodes, compliance & resource constraints
            </p>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-grow min-w-[240px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tenant, ID or region..."
                className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all shadow-sm"
              />
            </div>
            <button className="bg-gray-100 border border-gray-300 p-2.5 rounded-lg hover:bg-gray-200 transition-colors shadow-sm">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Tenant Table */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-4 text-xs uppercase font-semibold tracking-wide text-gray-500">
                    Tenant & Region
                  </th>
                  <th className="px-6 py-4 text-xs uppercase font-semibold tracking-wide text-gray-500">
                    Sub-Organizations
                  </th>
                  <th className="px-6 py-4 text-xs uppercase font-semibold tracking-wide text-gray-500">
                    Usage
                  </th>
                  <th className="px-6 py-4 text-xs uppercase font-semibold tracking-wide text-gray-500">
                    Compliance
                  </th>
                  <th className="px-6 py-4 text-xs uppercase font-semibold tracking-wide text-gray-500">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {MOCK_TENANTS.map((tenant) => (
                  <tr
                    key={tenant.id}
                    className="hover:bg-gray-50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                          {tenant.name}
                        </span>
                        <span className="text-xs text-gray-500 font-mono mt-0.5">
                          {tenant.id} • {tenant.region}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <Database className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-900">
                          {tenant.companyCount.toLocaleString()}
                        </span>
                        <span className="text-xs text-gray-500">companies</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-full max-w-[140px]">
                        <div className="flex justify-between text-xs mb-1.5 text-gray-600">
                          <span
                            className={
                              tenant.usageCurrent > 90
                                ? "text-red-600 font-medium"
                                : ""
                            }
                          >
                            {tenant.usageCurrent}%
                          </span>
                          <span>max {tenant.usageMax}k</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-500 ${
                              tenant.usageCurrent > 90
                                ? "bg-red-600"
                                : tenant.usageCurrent > 75
                                  ? "bg-amber-500"
                                  : "bg-emerald-600"
                            }`}
                            style={{
                              width: `${Math.min(tenant.usageCurrent, 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                          tenant.complianceStatus === "Verified"
                            ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                            : tenant.complianceStatus === "Flagged"
                              ? "bg-red-100 text-red-800 border border-red-200"
                              : "bg-amber-100 text-amber-800 border border-amber-200"
                        }`}
                      >
                        <div
                          className={`h-2 w-2 rounded-full ${
                            tenant.complianceStatus === "Verified"
                              ? "bg-emerald-500"
                              : tenant.complianceStatus === "Flagged"
                                ? "bg-red-500"
                                : "bg-amber-500"
                          }`}
                        />
                        {tenant.complianceStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span
                          className={`text-sm font-medium ${
                            tenant.status === "Frozen"
                              ? "text-red-600"
                              : tenant.status === "Maintenance"
                                ? "text-amber-600"
                                : "text-emerald-700"
                          }`}
                        >
                          {tenant.status}
                        </span>
                        <span className="text-xs text-gray-500 mt-0.5">
                          {tenant.lastActivity}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        {tenant.status === "Active" ? (
                          <button
                            onClick={() => openGuardModal(tenant, "freeze")}
                            className="p-2 hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-lg transition-colors"
                            title="Freeze Tenant"
                          >
                            <Snowflake className="w-4.5 h-4.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => openGuardModal(tenant, "resume")}
                            className="p-2 hover:bg-emerald-50 text-gray-600 hover:text-emerald-600 rounded-lg transition-colors"
                            title="Resume Tenant"
                          >
                            <Play className="w-4.5 h-4.5" />
                          </button>
                        )}
                        <button
                          onClick={() => openGuardModal(tenant, "limit")}
                          className="p-2 hover:bg-gray-100 text-gray-600 hover:text-gray-800 rounded-lg transition-colors"
                          title="Adjust Resource Limits"
                        >
                          <Settings2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Confirmation Modal */}
        {isActionModalOpen && selectedTenant && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white border border-gray-200 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <div
                className={`p-6 flex items-center gap-4 border-b border-gray-200 ${
                  actionType === "freeze" ? "bg-red-50" : "bg-blue-50"
                }`}
              >
                <div
                  className={`p-3 rounded-xl ${
                    actionType === "freeze"
                      ? "bg-red-100 text-red-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  {actionType === "freeze" ? (
                    <ShieldAlert className="w-6 h-6" />
                  ) : (
                    <Settings2 className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {actionType === "freeze"
                      ? "Freeze Tenant"
                      : "Modify Limits"}
                  </h3>
                  <p className="text-sm text-gray-600 mt-0.5">
                    Tenant ID:{" "}
                    <span className="font-mono font-medium">
                      {selectedTenant.id}
                    </span>
                  </p>
                </div>
              </div>

              <div className="p-6">
                <div className="bg-gray-50 rounded-lg p-5 border border-gray-200 mb-6">
                  <h4 className="text-xs uppercase font-semibold text-gray-500 mb-4 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" /> Action Impact
                  </h4>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Affected Organizations
                      </span>
                      <span className="font-medium text-gray-900">
                        {selectedTenant.companyCount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Current Usage</span>
                      <span className="font-medium text-gray-900">
                        {selectedTenant.usageCurrent}% of cap
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Audit Trail</span>
                      <span className="font-medium text-emerald-700">
                        Will be permanently logged
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  This action requires super-admin authorization and will be
                  permanently recorded with your identity in the compliance
                  ledger.
                </p>

                <div className="flex gap-4">
                  <button
                    onClick={closeModal}
                    className="flex-1 px-5 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    className={`flex-1 px-5 py-3 rounded-lg font-medium text-white transition-all active:scale-[0.98] ${
                      actionType === "freeze"
                        ? "bg-red-600 hover:bg-red-700 shadow-red-200/50 shadow-md"
                        : "bg-blue-600 hover:bg-blue-700 shadow-blue-200/50 shadow-md"
                    }`}
                  >
                    Confirm{" "}
                    {actionType === "freeze" ? "Freeze" : "Apply Changes"}
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 p-4 border-t border-gray-200 text-xs text-gray-500 font-medium flex items-center gap-2">
                <History className="w-3.5 h-3.5" />
                <span>
                  SUPER_ADMIN_OVERRIDE • {selectedTenant.id} •{" "}
                  {new Date().toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
