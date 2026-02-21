"use client";

import { useState } from "react";
import {
  Settings,
  Globe,
  ShieldCheck,
  DollarSign,
  Bell,
  Key,
  Database,
  ToggleLeft,
  ToggleRight,
  Save,
  Trash2,
  Plus,
  Edit,
  ChevronDown,
  Users,
  Mail,
  Lock,
  CreditCard,
} from "lucide-react";

// Mock data for demo
const mockApiKeys = [
  {
    id: "key-1",
    name: "Production Key",
    value: "sk_live_abc123",
    created: "2026-01-20",
  },
  {
    id: "key-2",
    name: "Development Key",
    value: "sk_test_def456",
    created: "2026-01-15",
  },
];

const mockIntegrations = [
  { name: "Stripe", connected: true },
  { name: "Twilio", connected: false },
  { name: "Google Cloud", connected: true },
];

export default function SuperAdminSettings() {
  const [activeTab, setActiveTab] = useState("general");
  const [formData, setFormData] = useState({
    platformName: "Super Admin Platform",
    timezone: "UTC",
    maintenanceMode: false,
    emailNotifications: true,
    require2FA: "",
    // Add more fields as needed
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSave = (section: string) => {
    // Implement save logic (API call)
    console.log(`Saving ${section} settings:`, formData);
  };

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "users", label: "User Management", icon: Users },
    { id: "security", label: "Security", icon: ShieldCheck },
    { id: "billing", label: "Billing", icon: DollarSign },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "integrations", label: "Integrations", icon: Globe },
    { id: "api", label: "API Keys", icon: Key },
    { id: "maintenance", label: "Maintenance", icon: Database },
  ];

  return (
    <div className="max-h-screen overflow-y-auto bg-white text-gray-900">
      <div className="p-5 sm:p-6 md:p-8 lg:p-10 max-w-[1920px] mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Settings className="w-7 h-7 text-red-600" />
            Platform Settings
          </h1>
          <p className="text-gray-600 mt-1.5 text-sm md:text-base">
            Configure system-wide preferences, security, and integrations
          </p>
        </header>

        {/* Tabs Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex flex-wrap gap-2 md:gap-0 -mb-px overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors
                    ${
                      activeTab === tab.id
                        ? "border-b-2 border-red-600 text-red-700"
                        : "text-gray-600 hover:text-gray-900"
                    }
                  `}
                >
                  <Icon size={18} />
                  <span className="hidden md:inline">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          {activeTab === "general" && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold text-gray-900">
                General Settings
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Platform Name
                  </label>
                  <input
                    type="text"
                    name="platformName"
                    value={formData.platformName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default Timezone
                  </label>
                  <select
                    name="timezone"
                    value={formData.timezone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all appearance-none bg-white"
                  >
                    <option>UTC</option>
                    <option>EST</option>
                    <option>PST</option>
                    <option>IST</option>
                  </select>
                  <ChevronDown
                    className="absolute right-3 top-10 pointer-events-none text-gray-500"
                    size={18}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between py-4 border-t border-gray-200">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Maintenance Mode
                  </label>
                  <p className="text-xs text-gray-500 mt-1">
                    Enable to restrict access during updates
                  </p>
                </div>
                <button
                  onClick={() =>
                    handleInputChange({
                      target: {
                        name: "maintenanceMode",
                        type: "checkbox",
                        checked: !formData.maintenanceMode,
                      },
                    } as any)
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                    formData.maintenanceMode ? "bg-red-600" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
                      formData.maintenanceMode
                        ? "translate-x-6"
                        : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => handleSave("general")}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors shadow-sm"
                >
                  <Save size={18} />
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold text-gray-900">
                User Management
              </h2>

              {/* Sub-tabs or sections */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="flex gap-4">
                  <button className="pb-3 text-sm font-medium border-b-2 border-red-600 text-red-700">
                    Admins
                  </button>
                  <button className="pb-3 text-sm font-medium text-gray-600 hover:text-gray-900">
                    Roles
                  </button>
                  <button className="pb-3 text-sm font-medium text-gray-600 hover:text-gray-900">
                    Permissions
                  </button>
                </nav>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium text-gray-900">
                    Admin Users
                  </h3>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">
                    <Plus size={16} />
                    Add Admin
                  </button>
                </div>

                {/* User List (table) */}
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-gray-50">
                      <tr className="text-xs text-gray-500 uppercase">
                        <th className="px-6 py-3 text-left">User</th>
                        <th className="px-6 py-3 text-left">Role</th>
                        <th className="px-6 py-3 text-left">Status</th>
                        <th className="px-6 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gray-200" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                John Doe
                              </p>
                              <p className="text-xs text-gray-500">
                                john@platform.com
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          Admin
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                            Active
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right flex gap-2 justify-end">
                          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 hover:bg-red-50 rounded-lg text-red-600">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                      {/* Add more rows */}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold text-gray-900">
                Security Settings
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between py-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Two-Factor Authentication
                    </label>
                    <p className="text-xs text-gray-500 mt-1">
                      Require 2FA for all admins
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      handleInputChange({
                        target: {
                          name: "require2FA",
                          type: "checkbox",
                          checked: !formData.require2FA,
                        },
                      } as any)
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      formData.require2FA ? "bg-red-600" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                        formData.require2FA ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Session Timeout
                    </label>
                    <p className="text-xs text-gray-500 mt-1">
                      Auto-logout after inactivity
                    </p>
                  </div>
                  <select
                    name="sessionTimeout"
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                  >
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>2 hours</option>
                  </select>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  IP Whitelisting
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Enter IP address (e.g. 192.168.1.1)"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg flex items-center gap-2">
                      <Plus size={16} />
                      Add
                    </button>
                  </div>
                  {/* List whitelisted IPs */}
                  <div className="border border-gray-200 rounded-lg divide-y">
                    <div className="px-4 py-3 flex justify-between items-center">
                      <span>192.168.1.1</span>
                      <button className="text-red-600 hover:text-red-700">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    {/* More IPs */}
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <button
                  onClick={() => handleSave("security")}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700"
                >
                  <Save size={18} />
                  Save Security Settings
                </button>
              </div>
            </div>
          )}

          {/* Add similar structures for other tabs */}
          {activeTab === "billing" && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold text-gray-900">
                Billing & Payments
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default Currency
                  </label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg">
                    <option>USD</option>
                    <option>EUR</option>
                    <option>INR</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Auto-Billing
                    </label>
                    <p className="text-xs text-gray-500 mt-1">
                      Enable automatic invoicing
                    </p>
                  </div>
                  <button
                    className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                      true ? "bg-red-600" : "bg-gray-200"
                    }`}
                  >
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white shadow translate-x-6" />
                  </button>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Payment Gateways
                </h3>
                <div className="space-y-4">
                  {mockIntegrations
                    .filter((int) => int.name === "Stripe")
                    .map((gateway) => (
                      <div
                        key={gateway.name}
                        className="flex justify-between items-center p-4 border border-gray-200 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <CreditCard size={20} className="text-gray-600" />
                          <span className="font-medium">{gateway.name}</span>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            gateway.connected
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {gateway.connected ? "Connected" : "Disconnected"}
                        </span>
                      </div>
                    ))}
                  <button className="w-full py-3 border border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-red-500 hover:text-red-600 transition-colors">
                    <Plus size={18} className="inline mr-2" />
                    Add Gateway
                  </button>
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <button className="px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2">
                  <Save size={18} />
                  Save Billing Settings
                </button>
              </div>
            </div>
          )}

          {/* Implement other tabs similarly with controls, tables, toggles, etc. */}
          {activeTab === "notifications" && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Notification Settings
              </h2>
              {/* Add email templates, notification preferences, etc. */}
            </div>
          )}

          {activeTab === "integrations" && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold text-gray-900">
                Integrations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockIntegrations.map((int) => (
                  <div
                    key={int.name}
                    className="p-4 border border-gray-200 rounded-lg"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-medium text-gray-900">
                        {int.name}
                      </span>
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                          int.connected
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {int.connected ? "Connected" : "Not Connected"}
                      </span>
                    </div>
                    <button className="w-full py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                      {int.connected ? "Manage" : "Connect"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "api" && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold text-gray-900">API Keys</h2>
              <div className="flex justify-end">
                <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                  <Plus size={16} />
                  Generate New Key
                </button>
              </div>
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full min-w-[700px]">
                  <thead className="bg-gray-50">
                    <tr className="text-xs text-gray-500 uppercase">
                      <th className="px-6 py-3 text-left">Name</th>
                      <th className="px-6 py-3 text-left">Key</th>
                      <th className="px-6 py-3 text-left">Created</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockApiKeys.map((key) => (
                      <tr key={key.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {key.name}
                        </td>
                        <td className="px-6 py-4 font-mono text-sm text-gray-700">
                          {key.value}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {key.created}
                        </td>
                        <td className="px-6 py-4 text-right flex gap-2 justify-end">
                          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 hover:bg-red-50 rounded-lg text-red-600">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "maintenance" && (
            <div className="space-y-8">
              <h2 className="text-xl font-semibold text-gray-900">
                System Maintenance
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="text-lg font-medium mb-4">Database Backup</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Last backup: 2026-01-24
                  </p>
                  <button className="w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                    Run Backup Now
                  </button>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="text-lg font-medium mb-4">Cache Clearing</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Clear system cache to optimize performance
                  </p>
                  <button className="w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                    Clear Cache
                  </button>
                </div>
              </div>
              {/* Add more maintenance controls */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
