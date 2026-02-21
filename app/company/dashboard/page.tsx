"use client";

import { useMemo, useState } from "react";
import type { ElementType, ReactNode } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  FileSearch,
  FileText,
  Filter,
  HardDrive,
  Lock,
  PhoneCall,
  Radio,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const callOrderTrend = [
  { day: "Mon", calls: 1820, orders: 420 },
  { day: "Tue", calls: 2100, orders: 508 },
  { day: "Wed", calls: 1680, orders: 392 },
  { day: "Thu", calls: 2450, orders: 560 },
  { day: "Fri", calls: 2680, orders: 620 },
  { day: "Sat", calls: 1930, orders: 455 },
  { day: "Sun", calls: 1520, orders: 380 },
];

const paymentMix = [
  { label: "UPI", amount: "₹1.2 Cr", change: "+8%" },
  { label: "COD", amount: "₹68 L", change: "-2%" },
  { label: "Card", amount: "₹46 L", change: "+5%" },
];

const complianceAlerts = [
  {
    title: "Prescription mismatch",
    detail: "2 orders missing Rx on high-risk products",
    status: "Requires review",
    severity: "High",
  },
  {
    title: "Consent capture drift",
    detail: "Audio consent below 98% threshold",
    status: "Investigate",
    severity: "Medium",
  },
  {
    title: "Payment disputes",
    detail: "4 open disputes tied to COD calls",
    status: "Track",
    severity: "Low",
  },
];

const teamPerformance = [
  { team: "Oncology Sales", calls: 820, conv: "32%", sla: "98%" },
  { team: "Retail Ops", calls: 640, conv: "28%", sla: "96%" },
  { team: "Key Accounts", calls: 520, conv: "41%", sla: "99%" },
  { team: "Cold Chain", calls: 410, conv: "24%", sla: "95%" },
];

const employeeRoster = [
  { name: "Mira Singh", role: "Lead Agent", status: "Available" },
  { name: "Rahul Das", role: "Compliance QA", status: "On Call" },
  { name: "Neha Joshi", role: "Outbound", status: "Training" },
];

const simUsage = [
  { label: "Primary SIM Pool", used: 84, total: 100 },
  { label: "Backup SIM Pool", used: 42, total: 60 },
  { label: "International SIMs", used: 16, total: 25 },
];

const invoices = [
  { id: "INV-2407", amount: "₹18,40,000", status: "Paid", date: "Aug 04" },
  { id: "INV-2408", amount: "₹19,25,000", status: "Due", date: "Sep 04" },
  { id: "INV-2409", amount: "₹16,95,000", status: "Scheduled", date: "Oct 04" },
];

const recentCalls = [
  {
    customer: "Apollo Pharmacy",
    intent: "Urgent restock",
    agent: "Mira (AI+Human)",
    status: "In review",
  },
  {
    customer: "Wellness Hub",
    intent: "Payment follow-up",
    agent: "Rahul",
    status: "Completed",
  },
  {
    customer: "CarePlus",
    intent: "Cold-chain dispatch",
    agent: "AI",
    status: "Escalated",
  },
];

const orders = [
  {
    id: "ORD-9051",
    drug: "OncoRelief 50mg",
    status: "Prescription pending",
    amount: "₹2,45,000",
    call: "CALL-4412",
  },
  {
    id: "ORD-9054",
    drug: "CardioFlex 10mg",
    status: "Payment pending",
    amount: "₹1,84,000",
    call: "CALL-4431",
  },
  {
    id: "ORD-9058",
    drug: "Neurovita 250ml",
    status: "Dispatched",
    amount: "₹96,000",
    call: "CALL-4455",
  },
];

const evidenceVault = [
  { id: "EV-1004", label: "Call recording", owner: "Apollo Pharmacy" },
  { id: "EV-1010", label: "Transcript", owner: "Wellness Hub" },
  { id: "EV-1014", label: "AI Summary", owner: "CarePlus" },
];

const auditLogs = [
  {
    id: "LOG-3312",
    activity: "Order edited by Rahul Das",
    time: "09:24 AM",
  },
  {
    id: "LOG-3315",
    activity: "Evidence export by Compliance QA",
    time: "10:02 AM",
  },
  {
    id: "LOG-3319",
    activity: "SIM pool reassigned",
    time: "11:18 AM",
  },
];

const KPI = ({
  title,
  value,
  change,
  icon: Icon,
  accent,
}: {
  title: string;
  value: string;
  change: string;
  icon: ElementType;
  accent: string;
}) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}
      >
        <Icon className="h-5 w-5 text-slate-900" />
      </div>
      <span className="text-xs font-semibold text-emerald-600">{change}</span>
    </div>
    <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
    <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
  </div>
);

const TabButton = ({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
      active
        ? "bg-slate-900 text-white shadow-sm"
        : "border border-slate-200 text-slate-600 hover:bg-slate-50"
    }`}
  >
    {label}
  </button>
);

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className={`${playfair.className} text-lg font-semibold text-slate-900`}>
    {children}
  </h2>
);

const Modal = ({
  isOpen,
  title,
  description,
  children,
  primaryAction,
  onClose,
}: {
  isOpen: boolean;
  title: string;
  description?: string;
  children?: ReactNode;
  primaryAction?: { label: string; onClick: () => void };
  onClose: () => void;
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            {description && (
              <p className="mt-1 text-sm text-slate-500">{description}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children && <div className="mt-5 space-y-4">{children}</div>}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
          >
            Close
          </button>
          {primaryAction && (
            <button
              onClick={primaryAction.onClick}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              {primaryAction.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default function CompanyDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [modalType, setModalType] = useState<
    | null
    | "report"
    | "order"
    | "call"
    | "payment"
    | "compliance"
    | "team"
    | "employee"
    | "sim"
    | "evidence"
    | "billing"
    | "settings"
    | "audit"
    | "ai"
  >(null);
  const [orderFilter, setOrderFilter] = useState("All");
  const [complianceFilter, setComplianceFilter] = useState("All");

  const filteredCompliance = useMemo(() => {
    if (complianceFilter === "All") return complianceAlerts;
    return complianceAlerts.filter(
      (alert) => alert.severity === complianceFilter,
    );
  }, [complianceFilter]);

  const tabs = [
    "Overview",
    "Calls",
    "Orders",
    "Payments",
    "Compliance",
    "Teams",
    "Employees",
    "SIM & Numbers",
    "Analytics",
    "AI Insights",
    "Evidence Vault",
    "Billing & Subscription",
    "Settings",
    "Audit Logs",
  ];

  return (
    <div className={`${inter.className} min-h-screen bg-white text-slate-900`}>
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-600">
              PharmaCorp India • Company Dashboard
            </p>
            <h1
              className={`${playfair.className} mt-2 text-3xl font-semibold tracking-tight`}
            >
              Mission Control for Calls, Orders, and Compliance
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Zero-trust overview of call intelligence, AI orders, payments, and
              compliance posture.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setModalType("report")}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Download Report
            </button>
            <button
              onClick={() => setModalType("order")}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Create Order
            </button>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <TabButton
              key={tab}
              label={tab}
              active={activeTab === tab}
              onClick={() => setActiveTab(tab)}
            />
          ))}
        </div>

        {activeTab === "Overview" && (
          <>
            <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <KPI
                title="Total Calls"
                value="84,210"
                change="+12% WoW"
                icon={PhoneCall}
                accent="bg-amber-100"
              />
              <KPI
                title="AI vs Human"
                value="62% / 38%"
                change="AI assist up"
                icon={Bot}
                accent="bg-emerald-100"
              />
              <KPI
                title="Total Orders"
                value="12,450"
                change="+6% MoM"
                icon={FileText}
                accent="bg-sky-100"
              />
              <KPI
                title="Compliance Alerts"
                value="3 Active"
                change="All high priority"
                icon={ShieldCheck}
                accent="bg-rose-100"
              />
            </section>

            <section className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <SectionTitle>Call & Order Trends</SectionTitle>
                    <p className="text-sm text-slate-500">
                      Weekly volume and AI conversion rate visibility.
                    </p>
                  </div>
                  <span className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    <CalendarClock className="h-4 w-4" /> Last 7 days
                  </span>
                </div>
                <div className="mt-6 h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={callOrderTrend}>
                      <defs>
                        <linearGradient
                          id="calls"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#0f172a"
                            stopOpacity={0.25}
                          />
                          <stop
                            offset="95%"
                            stopColor="#0f172a"
                            stopOpacity={0}
                          />
                        </linearGradient>
                        <linearGradient
                          id="orders"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#22c55e"
                            stopOpacity={0.35}
                          />
                          <stop
                            offset="95%"
                            stopColor="#22c55e"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="day" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "12px",
                          border: "1px solid #e2e8f0",
                          boxShadow: "0 10px 20px rgba(15, 23, 42, 0.08)",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="calls"
                        stroke="#0f172a"
                        fill="url(#calls)"
                        strokeWidth={2.5}
                      />
                      <Area
                        type="monotone"
                        dataKey="orders"
                        stroke="#22c55e"
                        fill="url(#orders)"
                        strokeWidth={2.5}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  <SectionTitle>Compliance Radar</SectionTitle>
                </div>
                <p className="mt-2 text-sm text-slate-500">
                  Alerts tied to calls, transcripts, and audit trails.
                </p>
                <div className="mt-5 space-y-4">
                  {complianceAlerts.map((alert) => (
                    <div
                      key={alert.title}
                      className="rounded-xl border border-amber-100 bg-amber-50/60 p-4"
                    >
                      <p className="text-sm font-semibold text-slate-900">
                        {alert.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        {alert.detail}
                      </p>
                      <span className="mt-3 inline-flex rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                        {alert.status}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setModalType("compliance")}
                  className="mt-6 w-full rounded-lg border border-amber-200 px-4 py-2 text-sm font-semibold text-amber-700"
                >
                  Review all alerts
                </button>
              </div>
            </section>
          </>
        )}

        {activeTab === "Calls" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <SectionTitle>Call Intelligence</SectionTitle>
                  <p className="text-sm text-slate-500">
                    Inbound and outbound calls with AI summaries.
                  </p>
                </div>
                <button className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                  <Filter className="h-4 w-4" /> Filter
                </button>
              </div>
              <div className="mt-6 space-y-4">
                {recentCalls.map((call) => (
                  <div
                    key={call.customer}
                    className="flex flex-col gap-2 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {call.customer}
                      </p>
                      <p className="text-xs text-slate-500">{call.intent}</p>
                    </div>
                    <div className="text-xs text-slate-600">
                      <p>{call.agent}</p>
                      <span className="mt-1 inline-flex rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                        {call.status}
                      </span>
                    </div>
                    <button
                      onClick={() => setModalType("call")}
                      className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white"
                    >
                      View call
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Call Health</SectionTitle>
              <div className="mt-6 space-y-4 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="font-semibold text-slate-900">AI takeover rate</p>
                  <p className="mt-1">32% of calls assisted in real time.</p>
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="font-semibold text-slate-900">
                    Average handle time
                  </p>
                  <p className="mt-1">03:42 min across 2,680 calls.</p>
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="font-semibold text-slate-900">Escalations</p>
                  <p className="mt-1">6 escalations flagged for QA review.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Orders" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <SectionTitle>Orders from Calls</SectionTitle>
                  <p className="text-sm text-slate-500">
                    Linked to call recordings and AI extraction.
                  </p>
                </div>
                <select
                  value={orderFilter}
                  onChange={(event) => setOrderFilter(event.target.value)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"
                >
                  <option>All</option>
                  <option>Prescription pending</option>
                  <option>Payment pending</option>
                  <option>Dispatched</option>
                </select>
              </div>
              <div className="mt-6 space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col gap-2 rounded-xl border border-slate-100 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {order.id} · {order.drug}
                        </p>
                        <p className="text-xs text-slate-500">
                          {order.status} · {order.call}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-slate-900">
                        {order.amount}
                      </span>
                    </div>
                  </div>
                ))}
                <p className="text-xs text-slate-400">
                  Showing orders: {orderFilter}
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Order Evidence Vault</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Compliance-ready proof linked to each order.
              </p>
              <div className="mt-5 space-y-4">
                {evidenceVault.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.id} · {item.label}
                      </p>
                      <p className="text-xs text-slate-500">{item.owner}</p>
                    </div>
                    <button
                      onClick={() => setModalType("evidence")}
                      className="text-xs font-semibold text-slate-600"
                    >
                      Open
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === "Payments" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Payment Status</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Expected vs received amounts with AI follow-up cues.
              </p>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {[
                  { label: "Expected", value: "₹3.8 Cr" },
                  { label: "Received", value: "₹3.1 Cr" },
                  { label: "Pending", value: "₹42 L" },
                  { label: "Disputed", value: "₹12 L" },
                  { label: "Refunded", value: "₹4.8 L" },
                  { label: "Written off", value: "₹2.1 L" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <p className="text-xs text-slate-500">{item.label}</p>
                    <p className="text-lg font-semibold text-slate-900">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setModalType("payment")}
                className="mt-6 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Launch AI follow-ups
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Payment Mix</SectionTitle>
              <div className="mt-6 space-y-3">
                {paymentMix.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-500">{item.change}</p>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === "Compliance" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <SectionTitle>Compliance Alerts</SectionTitle>
                  <p className="text-sm text-slate-500">
                    Prescription validation, consent, and drug rules.
                  </p>
                </div>
                <select
                  value={complianceFilter}
                  onChange={(event) => setComplianceFilter(event.target.value)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"
                >
                  <option>All</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div className="mt-6 space-y-4">
                {filteredCompliance.map((alert) => (
                  <div
                    key={alert.title}
                    className="rounded-xl border border-slate-100 p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {alert.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {alert.detail}
                        </p>
                      </div>
                      <span className="rounded-full bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-700">
                        {alert.severity}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                      <span>{alert.status}</span>
                      <button
                        onClick={() => setModalType("compliance")}
                        className="font-semibold text-slate-700"
                      >
                        View evidence
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Audit Readiness</SectionTitle>
              <div className="mt-6 space-y-4 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="font-semibold text-slate-900">
                    Consent coverage
                  </p>
                  <p className="mt-1">98.4% calls signed with verbal consent.</p>
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="font-semibold text-slate-900">Retention rules</p>
                  <p className="mt-1">7-year encrypted storage enforced.</p>
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="font-semibold text-slate-900">Open audits</p>
                  <p className="mt-1">1 pending regulatory review.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Teams" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <SectionTitle>Team Operations</SectionTitle>
                <button
                  onClick={() => setModalType("team")}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  Manage Teams
                </button>
              </div>
              <div className="mt-5 space-y-4">
                {teamPerformance.map((team) => (
                  <div
                    key={team.team}
                    className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {team.team}
                      </p>
                      <p className="text-xs text-slate-500">
                        {team.calls} calls • SLA {team.sla}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Activity className="h-3.5 w-3.5" /> {team.conv}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" /> 12 agents
                      </span>
                      <button className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 shadow-sm">
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Routing Rules</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Assign skill-based routing and AI thresholds.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  VIP routing enabled for Oncology accounts.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  AI auto-assist after 25 seconds.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Language routing: Hindi + English.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Employees" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <SectionTitle>Employee Directory</SectionTitle>
                <button
                  onClick={() => setModalType("employee")}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  Manage Access
                </button>
              </div>
              <div className="mt-5 space-y-3">
                {employeeRoster.map((employee) => (
                  <div
                    key={employee.name}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {employee.name}
                      </p>
                      <p className="text-xs text-slate-500">{employee.role}</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-600">
                      {employee.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Access Controls</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Role-based access enforced across 12 teams.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  MFA required for Admin and Super Admin.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  3 permission updates pending approval.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "SIM & Numbers" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Radio className="h-5 w-5 text-slate-700" />
                <SectionTitle>SIM Pools</SectionTitle>
              </div>
              <div className="mt-6 space-y-4">
                {simUsage.map((sim) => (
                  <div key={sim.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                      <span>{sim.label}</span>
                      <span>
                        {sim.used}/{sim.total}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-slate-900"
                        style={{ width: `${(sim.used / sim.total) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setModalType("sim")}
                className="mt-6 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Reassign SIMs
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Failover Status</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  2 backup gateways active with auto-switching enabled.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Concurrency limit: 180 calls.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Cost per SIM: ₹890/month.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Analytics" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Sales trends",
                value: "₹3.4 Cr",
                note: "Top drugs: OncoRelief, CardioFlex",
              },
              {
                title: "Conversion rate",
                value: "31%",
                note: "+4% vs last week",
              },
              {
                title: "Fraud signals",
                value: "0.8% flagged",
                note: "2 calls under review",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm font-semibold text-slate-900">
                  {item.title}
                </p>
                <p className="mt-3 text-xl font-semibold text-slate-900">
                  {item.value}
                </p>
                <p className="mt-2 text-xs text-slate-500">{item.note}</p>
              </div>
            ))}
          </section>
        )}

        {activeTab === "AI Insights" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-slate-700" />
                <SectionTitle>AI Insights</SectionTitle>
              </div>
              <div className="mt-6 space-y-4 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  AI accuracy: 96.4% on dosage extraction.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Missed opportunities: 12 calls flagged for follow-up.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Suggested script updates for cold-chain sales.
                </div>
              </div>
              <button
                onClick={() => setModalType("ai")}
                className="mt-6 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Review AI playbooks
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Optimization</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Suggested staffing: +3 agents from 4pm-6pm.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  AI takeover recommended for 14% of repeat callers.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Compliance risk forecast: low.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Evidence Vault" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <HardDrive className="h-5 w-5 text-slate-700" />
                <SectionTitle>Evidence Vault</SectionTitle>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Search encrypted recordings, transcripts, and summaries.
              </p>
              <div className="mt-5 space-y-3">
                {evidenceVault.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.id} · {item.label}
                      </p>
                      <p className="text-xs text-slate-500">{item.owner}</p>
                    </div>
                    <button
                      onClick={() => setModalType("evidence")}
                      className="text-xs font-semibold text-slate-600"
                    >
                      Retrieve
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Search Filters</SectionTitle>
              <div className="mt-6 space-y-3">
                <input
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  placeholder="Search by customer, drug, order ID"
                />
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <option>Evidence type</option>
                  <option>Recording</option>
                  <option>Transcript</option>
                  <option>AI Summary</option>
                </select>
                <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
                  Search vault
                </button>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Billing & Subscription" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-slate-700" />
                <SectionTitle>Billing & Invoices</SectionTitle>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Subscription usage and payment status.
              </p>
              <div className="mt-5 space-y-3">
                {invoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {invoice.id}
                      </p>
                      <p className="text-xs text-slate-500">{invoice.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">
                        {invoice.amount}
                      </p>
                      <button
                        onClick={() => setModalType("billing")}
                        className="text-xs font-semibold text-slate-500"
                      >
                        {invoice.status}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Plan & Usage</SectionTitle>
              <div className="mt-6 space-y-4 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Plan: Enterprise Plus · 180 concurrent calls.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Usage: 87% call minutes · 92% AI minutes.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  GST filings: Auto-generated monthly.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Settings" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-slate-700" />
                <SectionTitle>Company Settings</SectionTitle>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Timezone: Asia/Kolkata
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Data residency: India (Mumbai)
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Consent prompts: Enabled
                </div>
              </div>
              <button
                onClick={() => setModalType("settings")}
                className="mt-6 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Edit settings
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-slate-700" />
                <SectionTitle>Security Policies</SectionTitle>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Encryption visibility: masked keys only.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  MFA enforced for Admin roles.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  API signing: enabled for all requests.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Audit Logs" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <FileSearch className="h-5 w-5 text-slate-700" />
                <SectionTitle>Audit Logs</SectionTitle>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                SOC-2 style access trails and system changes.
              </p>
              <div className="mt-5 space-y-3">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {log.activity}
                      </p>
                      <p className="text-xs text-slate-500">{log.id}</p>
                    </div>
                    <span className="text-xs text-slate-500">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Exports</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Export audit logs for regulatory review.
              </p>
              <button
                onClick={() => setModalType("audit")}
                className="mt-6 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Export logs
              </button>
            </div>
          </section>
        )}
      </div>

      <Modal
        isOpen={modalType === "report"}
        title="Download reports"
        description="Export calls, orders, and compliance metrics."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Generate report",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="h-4 w-4" /> Calls
            + recordings
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="h-4 w-4" /> Orders
            + payments
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4" /> Compliance audit logs
          </label>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "order"}
        title="Create new order"
        description="Kickstart a compliant order linked to a call transcript."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Save order",
          onClick: () => setModalType(null),
        }}
      >
        <div className="grid gap-3">
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="Customer / Pharmacy name"
          />
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="Primary product / SKU"
          />
          <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option>Payment mode</option>
            <option>UPI</option>
            <option>COD</option>
            <option>Card</option>
          </select>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "call"}
        title="Call details"
        description="Review lifecycle, transcript, and linked orders."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Open transcript",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Lifecycle: Ringing → Connected → AI takeover → Completed
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            AI summary: urgent restock + delivery within 6 hours.
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "payment"}
        title="AI payment follow-ups"
        description="Launch follow-ups for pending and disputed payments."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Start follow-ups",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            14 invoices flagged for outreach today.
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            SMS + WhatsApp enabled for urgent follow-ups.
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "compliance"}
        title="Compliance evidence review"
        description="Validate consent, prescription, and audit trails."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Mark reviewed",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Consent capture: 98.4% (2 missing)
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Rx verification: 96.2% (4 pending)
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Audit trail: complete for last 30 days
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "team"}
        title="Team operations"
        description="Adjust staffing, routing, and AI assistance levels."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Save changes",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <label className="block">
            Active agents
            <input
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              placeholder="48"
            />
          </label>
          <label className="block">
            AI assist threshold
            <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2">
              <option>Auto-assist after 20s</option>
              <option>Auto-assist after 30s</option>
              <option>Manual only</option>
            </select>
          </label>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "employee"}
        title="Employee permissions"
        description="Assign roles and access boundaries."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Save access",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            3 role changes awaiting approval.
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Access review scheduled monthly.
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "sim"}
        title="SIM reassignment"
        description="Reassign pools and configure failover routing."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Apply changes",
          onClick: () => setModalType(null),
        }}
      >
        <div className="grid gap-3">
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="Team name"
          />
          <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option>SIM pool</option>
            <option>Primary</option>
            <option>Backup</option>
            <option>International</option>
          </select>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "evidence"}
        title="Evidence vault retrieval"
        description="Request encrypted evidence for review."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Retrieve",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Retrieval will be logged in audit trails.
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "billing"}
        title="Invoice details"
        description="Review payment status and download GST invoice."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Download PDF",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Invoice cycle: Aug 2024
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Amount due: ₹19,25,000
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Payment status: Due on Sep 04
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "settings"}
        title="Company settings"
        description="Update policy and notification preferences."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Save settings",
          onClick: () => setModalType(null),
        }}
      >
        <div className="grid gap-3">
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="Default language"
          />
          <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option>Notification level</option>
            <option>Critical only</option>
            <option>All compliance events</option>
          </select>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "audit"}
        title="Export audit logs"
        description="Generate a signed audit trail export."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Export",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Range: last 30 days
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Format: PDF + JSON
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "ai"}
        title="AI playbooks"
        description="Review recommended scripts and optimizations."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Apply updates",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            4 script updates ready for approval.
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            2 compliance prompts recommended.
          </div>
        </div>
      </Modal>
    </div>
  );
}
