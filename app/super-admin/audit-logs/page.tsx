"use client";

import React, { useState, useMemo } from "react";
import {
  Clock,
  User,
  Activity,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Download,
  Calendar,
  ChevronDown,
  ChevronUp,
  Eye,
  FileText,
} from "lucide-react";
import { format } from "date-fns";
import { CSVLink } from "react-csv";

const MOCK_AUDIT_LOGS = [
  {
    id: "LOG-001",
    timestamp: new Date("2026-01-25T14:30:00Z"),
    actor: "super_admin@platform.com",
    action: "Tenant Created",
    outcome: "Success",
    details: 'New tenant "EuroMed Partners" added with ID T-8801',
  },
  {
    id: "LOG-002",
    timestamp: new Date("2026-01-25T13:45:00Z"),
    actor: "system@platform.com",
    action: "Key Rotation",
    outcome: "Success",
    details: "Global encryption keys rotated successfully",
  },
  {
    id: "LOG-003",
    timestamp: new Date("2026-01-25T12:15:00Z"),
    actor: "admin@tenantX.com",
    action: "Login Attempt",
    outcome: "Failure",
    details: "Invalid credentials from IP 192.168.1.1",
  },
  {
    id: "LOG-004",
    timestamp: new Date("2026-01-24T18:20:00Z"),
    actor: "super_admin@platform.com",
    action: "Platform Lockdown",
    outcome: "Success",
    details: "Emergency lockdown initiated",
  },
  {
    id: "LOG-005",
    timestamp: new Date("2026-01-24T10:05:00Z"),
    actor: "system@platform.com",
    action: "Backup Completed",
    outcome: "Success",
    details: "Daily database backup finished",
  },
  // Add more logs as needed for demo
];

export default function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOutcome, setSelectedOutcome] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortBy, setSortBy] = useState("timestamp");
  const [sortOrder, setSortOrder] = useState("desc");
  const [expandedLog, setExpandedLog] = useState<string | null>(null);

  // Filtered and sorted logs
  const filteredLogs = useMemo(() => {
    return MOCK_AUDIT_LOGS.filter((log) => {
      const matchesSearch =
        log.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.details.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesOutcome =
        selectedOutcome === "All" || log.outcome === selectedOutcome;

      const logDate = log.timestamp.getTime();
      const fromDate = dateFrom ? new Date(dateFrom).getTime() : -Infinity;
      const toDate = dateTo
        ? new Date(dateTo).setHours(23, 59, 59, 999)
        : Infinity;

      return (
        matchesSearch &&
        matchesOutcome &&
        logDate >= fromDate &&
        logDate <= toDate
      );
    }).sort((a, b) => {
      if (sortBy === "timestamp") {
        return sortOrder === "desc"
          ? b.timestamp.getTime() - a.timestamp.getTime()
          : a.timestamp.getTime() - b.timestamp.getTime();
      }
      // Add more sorting fields if needed
      return 0;
    });
  }, [searchQuery, selectedOutcome, dateFrom, dateTo, sortBy, sortOrder]);

  // CSV Export Data
  const csvData = useMemo(() => {
    return [
      ["ID", "Timestamp", "Actor", "Action", "Outcome", "Details"],
      ...filteredLogs.map((log) => [
        log.id,
        format(log.timestamp, "yyyy-MM-dd HH:mm:ss"),
        log.actor,
        log.action,
        log.outcome,
        log.details,
      ]),
    ];
  }, [filteredLogs]);

  const toggleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "desc" ? "asc" : "desc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  return (
    <div className="min-h-screen overflow-y-auto bg-white text-gray-900">
      <div className="p-5 sm:p-6 md:p-8 lg:p-10 max-w-[1920px] mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <FileText className="w-7 h-7 text-red-600" />
            Audit Logs Explorer
          </h1>
          <p className="text-gray-600 mt-1.5 text-sm md:text-base">
            Immutable record of all platform actions • Optimized for
            investigations
          </p>
        </header>

        {/* Filters & Controls */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 md:p-6 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            {/* Search */}
            <div className="relative flex-grow w-full md:w-auto">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search logs by ID, actor, action..."
                className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all shadow-sm"
              />
            </div>

            {/* Outcome Filter */}
            <div className="relative w-full md:w-40">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={selectedOutcome}
                onChange={(e) => setSelectedOutcome(e.target.value)}
                className="w-full appearance-none bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all shadow-sm"
              >
                <option>All Outcomes</option>
                <option>Success</option>
                <option>Failure</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>

            {/* Date Range */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Calendar className="w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="border border-gray-300 rounded-lg py-2 px-3 text-sm shadow-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <span className="text-gray-500">to</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="border border-gray-300 rounded-lg py-2 px-3 text-sm shadow-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            {/* Export */}
            <CSVLink
              data={csvData}
              filename={`audit_logs_${format(new Date(), "yyyy-MM-dd")}.csv`}
              className="flex items-center gap-2 px-4 py-2.5 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-900 transition-colors shadow-sm ml-auto"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export CSV</span>
            </CSVLink>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th
                    className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer"
                    onClick={() => toggleSort("timestamp")}
                  >
                    <div className="flex items-center gap-1">
                      Timestamp
                      {sortBy === "timestamp" &&
                        (sortOrder === "desc" ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronUp className="w-4 h-4" />
                        ))}
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Actor
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Action
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Outcome
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-8 text-center text-gray-500 text-sm"
                    >
                      No logs match your filters
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <React.Fragment key={log.id}>
                      <tr className="hover:bg-gray-50 transition-colors group">
                        <td className="px-6 py-4 text-sm text-gray-700">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-500" />
                            {format(log.timestamp, "MMM dd, yyyy HH:mm:ss")}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-500" />
                            {log.actor}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4 text-gray-500" />
                            {log.action}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                              log.outcome === "Success"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {log.outcome === "Success" ? (
                              <CheckCircle className="w-3.5 h-3.5" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5" />
                            )}
                            {log.outcome}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() =>
                              setExpandedLog(
                                expandedLog === log.id ? null : log.id,
                              )
                            }
                            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                        </td>
                      </tr>
                      {expandedLog === log.id && (
                        <tr className="bg-gray-50">
                          <td
                            colSpan={5}
                            className="px-6 py-4 text-sm text-gray-700"
                          >
                            <div className="p-4 bg-white border border-gray-200 rounded-lg">
                              <p className="font-medium mb-2">Full Details:</p>
                              <p>{log.details}</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
