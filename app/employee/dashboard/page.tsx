"use client";

import { useState } from "react";
import type { ElementType, ReactNode } from "react";
import { Playfair_Display, Inter } from "next/font/google";
import {
  BadgeCheck,
  Bot,
  CheckCircle2,
  ClipboardList,
  Headphones,
  PhoneCall,
  Sparkles,
  Timer,
  User,
  Wallet,
  X,
} from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const assignedCalls = [
  {
    customer: "Apollo Pharmacy",
    reason: "Chronic refill renewal",
    time: "10:30 AM",
    priority: "High",
  },
  {
    customer: "Dr. Reddy Clinic",
    reason: "Bulk order review",
    time: "11:05 AM",
    priority: "Normal",
  },
  {
    customer: "Wellness Hub",
    reason: "Payment follow-up",
    time: "11:45 AM",
    priority: "Medium",
  },
];

const callHistory = [
  {
    id: "CALL-4412",
    customer: "CarePlus Pharmacy",
    outcome: "Order placed",
    date: "Today 9:10 AM",
  },
  {
    id: "CALL-4418",
    customer: "Apollo Chain",
    outcome: "Escalated",
    date: "Yesterday 6:40 PM",
  },
  {
    id: "CALL-4421",
    customer: "Wellness Hub",
    outcome: "Payment follow-up",
    date: "Yesterday 5:20 PM",
  },
];

const aiAssist = [
  "Detected dosage mismatch on CardioFlex 10mg order.",
  "Customer intent: urgent delivery within 4 hours.",
  "Suggested compliance script ready for consent capture.",
];

const orderTasks = [
  { id: "ORD-9051", status: "Drafting", eta: "12 min" },
  { id: "ORD-9054", status: "Awaiting Rx", eta: "32 min" },
  { id: "ORD-9058", status: "Payment Pending", eta: "45 min" },
];

const kpis = [
  { label: "Calls Today", value: "24", icon: PhoneCall },
  { label: "Resolved Orders", value: "12", icon: ClipboardList },
  { label: "Conversion Rate", value: "38%", icon: BadgeCheck },
  { label: "Avg Handle Time", value: "03:20", icon: Timer },
];

const KPI = ({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: ElementType;
}) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
        <Icon className="h-5 w-5 text-slate-700" />
      </div>
      <span className="text-xs font-semibold text-emerald-600">On track</span>
    </div>
    <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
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
        ? "bg-cyan-600 text-white shadow-sm"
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
              className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white"
            >
              {primaryAction.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default function EmployeeDashboard() {
  const [activeTab, setActiveTab] = useState("My Calls");
  const [modalType, setModalType] = useState<
    null | "brief" | "queue" | "call" | "payment" | "profile"
  >(null);

  const tabs = [
    "My Calls",
    "Live Call Screen",
    "Call History",
    "Orders",
    "Payments",
    "AI Suggestions",
    "Performance",
    "Profile Settings",
  ];

  return (
    <div className={`${inter.className} min-h-screen bg-white text-slate-900`}>
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <header className="flex flex-col gap-3 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-cyan-600">
              Employee Dashboard • Agent Mira
            </p>
            <h1
              className={`${playfair.className} mt-2 text-3xl font-semibold tracking-tight`}
            >
              Focused Call Desk with AI Assistance
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage assigned calls, update orders, and track payment status in
              real time.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setModalType("brief")}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Start Shift Brief
            </button>
            <button
              onClick={() => setModalType("queue")}
              className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-500"
            >
              Join Live Queue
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

        <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <KPI key={kpi.label} label={kpi.label} value={kpi.value} icon={kpi.icon} />
          ))}
        </section>

        {activeTab === "My Calls" && (
          <section className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Headphones className="h-5 w-5 text-slate-700" />
                <SectionTitle>Assigned Calls</SectionTitle>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Prioritized call list based on intent and SLA.
              </p>
              <div className="mt-5 space-y-4">
                {assignedCalls.map((call) => (
                  <div
                    key={call.customer}
                    className="flex flex-col gap-2 rounded-xl border border-slate-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {call.customer}
                      </p>
                      <p className="text-xs text-slate-500">{call.reason}</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-600">
                      <span>{call.time}</span>
                      <span className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                        {call.priority}
                      </span>
                      <button
                        onClick={() => setModalType("call")}
                        className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white"
                      >
                        Join
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-600" />
                <SectionTitle>AI Guidance</SectionTitle>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Real-time prompts from the intelligence layer.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-700">
                {aiAssist.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Bot className="mt-0.5 h-4 w-4 text-cyan-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl border border-cyan-100 bg-cyan-50 px-4 py-3 text-xs text-cyan-700">
                AI confidence: 94% • 2 escalations suggested today.
              </div>
            </div>
          </section>
        )}

        {activeTab === "Live Call Screen" && (
          <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Live Call Screen</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Real-time transcript and AI assistance.
              </p>
              <div className="mt-5 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Transcript: “Confirming dosage for CardioFlex 10mg..."
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  AI alert: verify prescription before payment.
                </div>
                <button
                  onClick={() => setModalType("call")}
                  className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Open live call tools
                </button>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Quick Actions</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Create order with AI suggestions.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Escalate to supervisor.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Call History" && (
          <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Call History</SectionTitle>
              <div className="mt-5 space-y-3">
                {callHistory.map((call) => (
                  <div
                    key={call.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {call.customer}
                      </p>
                      <p className="text-xs text-slate-500">{call.outcome}</p>
                    </div>
                    <span className="text-xs text-slate-500">{call.date}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Recording Access</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  5 recordings ready for review.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  2 transcripts flagged for QA.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Orders" && (
          <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-slate-700" />
                <SectionTitle>Order Tasks</SectionTitle>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Orders you are updating or waiting on.
              </p>
              <div className="mt-5 space-y-3">
                {orderTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {task.id}
                      </p>
                      <p className="text-xs text-slate-500">{task.status}</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-600">
                      ETA {task.eta}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-slate-700" />
                <SectionTitle>Quality Checklist</SectionTitle>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  5 orders awaiting consent verification.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  2 orders flagged for dosage mismatch.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  4 orders synced to payment gateway.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Payments" && (
          <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-slate-700" />
                <SectionTitle>Payments & Follow-ups</SectionTitle>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Payment status tied to today’s calls.
              </p>
              <div className="mt-5 space-y-4">
                {[
                  {
                    label: "Pending payments",
                    value: "₹1,42,000",
                    note: "Follow-up on 3 invoices",
                  },
                  {
                    label: "Collected today",
                    value: "₹3,90,000",
                    note: "2 COD + 1 UPI",
                  },
                  {
                    label: "Disputes",
                    value: "2",
                    note: "Awaiting resolution",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-100 px-4 py-3"
                  >
                    <p className="text-xs text-slate-500">{item.label}</p>
                    <p className="text-lg font-semibold text-slate-900">
                      {item.value}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-xs text-slate-500">{item.note}</p>
                      <button
                        onClick={() => setModalType("payment")}
                        className="text-xs font-semibold text-cyan-600"
                      >
                        Follow up
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-slate-700" />
                <SectionTitle>Compliance Score</SectionTitle>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Compliance checklist completed for 5 calls.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Latest QA score: 96%.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  1 dispute pending resolution.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "AI Suggestions" && (
          <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>AI Suggestions</SectionTitle>
              <p className="mt-2 text-sm text-slate-500">
                Personalized coaching and alerts.
              </p>
              <div className="mt-5 space-y-4">
                {aiAssist.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-slate-100 px-4 py-3 text-sm text-slate-600"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Learning Feedback</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Improve objection handling for pricing questions.
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Suggested script: confirm prescription expiry.
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Performance" && (
          <section className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Call handling efficiency",
                value: "92%",
                note: "Top 10% of team",
              },
              {
                title: "Order accuracy",
                value: "97%",
                note: "2 corrections this week",
              },
              {
                title: "Compliance score",
                value: "96%",
                note: "QA coverage 88%",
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

        {activeTab === "Profile Settings" && (
          <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-slate-700" />
                <SectionTitle>Profile Settings</SectionTitle>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Preferred language: English
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Availability: 9:00 AM - 6:00 PM
                </div>
              </div>
              <button
                onClick={() => setModalType("profile")}
                className="mt-6 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Update profile
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle>Notifications</SectionTitle>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-100 p-4">
                  Alerts: Compliance + Payment
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  Email summary: Daily
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      <Modal
        isOpen={modalType === "brief"}
        title="Shift briefing"
        description="Review today’s priorities and compliance updates."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Start shift",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Priority accounts: Apollo, CarePlus, Wellness Hub
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Compliance reminder: verbal consent before payment capture.
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "queue"}
        title="Join live queue"
        description="Confirm you’re ready to accept calls."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Go online",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Current wait time: 42 seconds
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            AI assist enabled for urgent calls.
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "call"}
        title="Join call"
        description="Connect to the caller with AI assistance."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Connect",
          onClick: () => setModalType(null),
        }}
      >
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 p-3">
            Caller context: reorder request + payment follow-up.
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            Suggested script: confirm dosage, capture consent, confirm delivery.
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "payment"}
        title="Payment follow-up"
        description="Send payment reminder and log next action."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Send reminder",
          onClick: () => setModalType(null),
        }}
      >
        <div className="grid gap-3">
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="Customer name"
          />
          <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option>Reminder channel</option>
            <option>SMS</option>
            <option>Email</option>
            <option>WhatsApp</option>
          </select>
        </div>
      </Modal>

      <Modal
        isOpen={modalType === "profile"}
        title="Profile settings"
        description="Update availability and notification preferences."
        onClose={() => setModalType(null)}
        primaryAction={{
          label: "Save profile",
          onClick: () => setModalType(null),
        }}
      >
        <div className="grid gap-3">
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="Availability window"
          />
          <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option>Notification preference</option>
            <option>All alerts</option>
            <option>Critical only</option>
          </select>
        </div>
      </Modal>
    </div>
  );
}
