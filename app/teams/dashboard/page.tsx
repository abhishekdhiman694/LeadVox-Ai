"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import {
  Bot,
  CheckCircle2,
  Headphones,
  MessageSquareText,
  Radio,
  Signal,
  Timer,
  Users,
  X,
} from "lucide-react";
import {
  Bar,
  BarChart,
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

const queueMetrics = [
  { label: "Waiting", value: 14 },
  { label: "In Call", value: 9 },
  { label: "AI Assist", value: 6 },
  { label: "Escalations", value: 2 },
];

const performanceData = [
  { name: "Mon", handled: 180, sla: 96 },
  { name: "Tue", handled: 210, sla: 94 },
  { name: "Wed", handled: 168, sla: 97 },
  { name: "Thu", handled: 236, sla: 95 },
  { name: "Fri", handled: 260, sla: 98 },
];

const liveCalls = [
  {
    caller: "Dr. Mehta",
    intent: "Urgent oncology restock",
    duration: "04:21",
    status: "AI assisting",
  },
  {
    caller: "CarePlus Pharmacy",
    intent: "Order confirmation",
    duration: "02:08",
    status: "Human only",
  },
  {
    caller: "Apollo Chain",
    intent: "Price negotiation",
    duration: "06:41",
    status: "Supervisor listening",
  },
];

const agentStatus = [
  { name: "Riya Sharma", state: "On Call", score: "96%" },
  { name: "Kabir Rao", state: "After Call Work", score: "93%" },
  { name: "Ananya Patel", state: "Available", score: "98%" },
  { name: "Deepak Nair", state: "AI Coaching", score: "95%" },
];

const orderPipeline = [
  { stage: "Draft", count: 18 },
  { stage: "Verification", count: 12 },
  { stage: "Payment", count: 9 },
  { stage: "Dispatch", count: 6 },
];

const teamPayments = [
  { label: "Pending", value: "₹18 L", note: "6 invoices" },
  { label: "Collected", value: "₹52 L", note: "Today" },
  { label: "Disputed", value: "₹4 L", note: "2 cases" },
];

const simAssignments = [
  { pool: "Primary", assigned: 42, limit: 60 },
  { pool: "Backup", assigned: 12, limit: 20 },
  { pool: "International", assigned: 6, limit: 10 },
];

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
        ? "bg-indigo-600 text-white shadow-sm"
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
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              {primaryAction.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const QueueCard = ({ label, value }: { label: string; value: number }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <p className="text-sm font-medium text-slate-500">{label}</p>
    <div className="mt-2 flex items-center justify-between">
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
      <Signal className="h-5 w-5 text-slate-400" />
    </div>
  </div>
);

export default function TeamDashboard() {
  const [activeTab, setActiveTab] = useState("Team Overview");
  const [modalType, setModalType] = useState<
    null | "queue" | "campaign" | "call" | "coach" | "sim" | "settings"
  >(null);

  const tabs = [
    "Team Overview",
    "Live Calls",
    "Call Queue",
    "Orders",
    "Payments",
    "AI Assistance",
    "Performance Analytics",
    "SIM Assignment",
    "Team Settings",
  ];

  return (
    <div className={`${inter.className} min-h-screen bg-white text-slate-900`}>
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <header className="flex flex-col gap-3 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-indigo-600">
              Team Dashboard • North Region
            </p>
            <h1
              className={`${playfair.className} mt-2 text-3xl font-semibold tracking-tight`}
            >
              Operational Control for Team Leaders
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Track queues, call quality, and real-time AI guidance for your
              team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setModalType("queue")}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              View Queue Rules
            </button>
            <button
              onClick={() => setModalType("campaign")}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
            >
              Start Campaign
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

        {activeTab === "Team Overview" && (
          <>
            <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {queueMetrics.map((item) => (
                <QueueCard key={item.label} label={item.label} value={item.value} />
              ))}
            </section>

            <section className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <SectionTitle>Team Performance</SectionTitle>
                    <p className="text-sm text-slate-500">
                      Call handling volume and SLA adherence.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    <Timer className="h-4 w-4" /> Week to date
                  </span>
                </div>
                <div className="mt-6 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={performanceData} barSize={32}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "12px",
                          border: "1px solid #e2e8f0",
                        }}
                      />
                      <Bar
                        dataKey="handled"
                        fill="#4f46e5"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <Headphones className="h-5 w-5 text-slate-700" />
                  <SectionTitle>Live Call Monitor</SectionTitle>
                </div>
                <p className="mt-2 text-sm text-slate-500">
                  Active conversations with AI support levels.
                </p>
                <div className="mt-5 space-y-4">
                  {liveCalls.map((call) => (
                    <div
                      key={call.caller}
                      className="rounded-xl border border-slate-100 px-4 py-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {call.caller}
                          </p>
                          <p className="text-xs text-slate-500">
                            {call.intent}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-slate-600">
                          {call.duration}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="inline-flex rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                          {call.status}
                        </span>
                        <button
                          onClick={() => setModalType("call")}
                          className="text-xs font-semibold text-indigo-600"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === "Live Calls" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Active Calls</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Real-time call monitoring and escalation.
              </p>
              <div className="mt-5 space-y-4">
                {liveCalls.map((call) => (
                  <div
                    key={call.caller}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {call.caller}
                      </p>
                      <p className="text-xs text-slate-500">{call.intent}</p>
                    </div>
                    <button
                      onClick={() => setModalType("call")}
                      className="rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-semibold text-white"
                    >
                      Inspect
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Escalation Status</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  2 supervisor listens active.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  1 compliance warning pending sign-off.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Call Queue" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Queue Status</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Wait times and routing priorities.
              </p>
              <div className="mt-5 space-y-4">
                {queueMetrics.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <span className="text-sm font-semibold text-slate-900">
                      {item.label}
                    </span>
                    <span className="text-sm text-slate-600">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Routing Logic</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  VIP routing enabled.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  AI takeover after 45s.
                </div>
                <button
                  onClick={() => setModalType("queue")}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
                >
                  Update queue rules
                </button>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Orders" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <MessageSquareText className="h-5 w-5 text-slate-700" />
                <SectionTitle>Order Pipeline</SectionTitle>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Team-managed orders tied to live calls.
              </p>
              <div className="mt-5 space-y-4">
                {orderPipeline.map((stage) => (
                  <div key={stage.stage} className="space-y-2">
                    <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                      <span>{stage.stage}</span>
                      <span>{stage.count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-indigo-600"
                        style={{ width: `${(stage.count / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
                <div className="flex items-center gap-2 font-semibold">
                  <Bot className="h-4 w-4" /> AI Suggestions ready for 6 calls
                </div>
                <p className="mt-1 text-xs text-indigo-600">
                  Review flagged scripts before next shift rotation.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Order SLA</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  9 orders awaiting payment confirmation.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  6 orders assigned for dispatch today.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Avg order completion time: 2h 18m.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Payments" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Team Payments</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Follow-ups and disputes scoped to this team.
              </p>
              <div className="mt-5 space-y-3">
                {teamPayments.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <p className="text-xs text-slate-500">{item.label}</p>
                    <p className="text-lg font-semibold text-slate-900">
                      {item.value}
                    </p>
                    <p className="text-xs text-slate-500">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Payment Actions</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  3 follow-ups scheduled for today.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  1 dispute awaiting confirmation.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "AI Assistance" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>AI Assistance</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Suggested replies and compliance warnings.
              </p>
              <div className="mt-5 space-y-4 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  6 calls flagged for consent confirmation.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Script update: pricing changes compliance check.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  AI accuracy: 96% on dosage extraction.
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>AI Review Queue</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  4 calls awaiting supervisor review.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  2 escalations recommended.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Performance Analytics" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Agent productivity",
                value: "42 calls/agent",
                note: "Peak window 4pm-6pm",
              },
              {
                title: "Quality score",
                value: "96.4%",
                note: "QA coverage 92%",
              },
              {
                title: "AI vs Human",
                value: "68% AI assist",
                note: "32% human only",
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

        {activeTab === "SIM Assignment" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Radio className="h-5 w-5 text-slate-700" />
                <SectionTitle>SIM Assignment</SectionTitle>
              </div>
              <div className="mt-6 space-y-4">
                {simAssignments.map((sim) => (
                  <div key={sim.pool} className="space-y-2">
                    <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                      <span>{sim.pool} Pool</span>
                      <span>
                        {sim.assigned}/{sim.limit}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-indigo-600"
                        style={{ width: `${(sim.assigned / sim.limit) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setModalType("sim")}
                className="mt-6 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Adjust assignments
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Concurrency</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Active concurrency: 42 / 60
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Failover ready: Yes
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Team Settings" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Team Settings</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Default routing: skill-based
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Escalation threshold: 2 minutes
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
              <SectionTitle>Access</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  12 agents with call permissions.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  2 supervisors with approval rights.
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      <Modal
        isOpen={modalType === "queue"}
        title="Queue rules"
        description="Review routing logic and SLA thresholds."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Update rules",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Priority: VIP + Medical urgent routed in under 30 seconds.
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Language routing: Hindi + English by availability.
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            AI takeover if wait time exceeds 45s.
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "campaign"}
        title="Start outbound campaign"
        description="Launch a compliant outbound campaign for follow-ups."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Launch",
          onClick: () => setModalType(null),
        }}
      >
        <div className="grid gap-3">
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="Campaign name"
          />
          <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option>Target segment</option>
            <option>Overdue payments</option>
            <option>Subscription renewals</option>
            <option>Cold chain alerts</option>
          </select>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "call"}
        title="Live call snapshot"
        description="Monitor active conversation and AI cues."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Escalate",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            AI suggestion: offer expedited delivery within 4 hours.
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Compliance: consent prompt queued for confirmation.
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "coach"}
        title="Coach agent"
        description="Schedule AI coaching and QA reviews."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Schedule",
          onClick: () => setModalType(null),
        }}
      >
        <div className="grid gap-3">
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="Coaching focus"
          />
          <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option>Compliance scripting</option>
            <option>Objection handling</option>
            <option>Order accuracy</option>
          </select>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "sim"}
        title="SIM assignment"
        description="Adjust SIM allocations within company limits."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Save allocation",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Primary pool available: 18 SIMs
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Backup pool available: 8 SIMs
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "settings"}
        title="Team settings"
        description="Update routing preferences and alerts."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Save settings",
          onClick: () => setModalType(null),
        }}
      >
        <div className="grid gap-3">
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="Escalation threshold (minutes)"
          />
          <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option>Notification level</option>
            <option>Critical only</option>
            <option>All alerts</option>
          </select>
        </div>
      </Modal>
    </div>
  );
}
