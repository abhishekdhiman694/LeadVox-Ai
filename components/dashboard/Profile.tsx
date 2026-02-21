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
  UserCircle,
  Mail,
  Lock,
  CreditCard,
  Save,
  Trash2,
  Plus,
  Edit,
  ChevronDown,
  Users,
  Search,
  Eye,
  EyeOff,
  LogOut,
  Smartphone,
} from "lucide-react";

// Mock data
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

const mockUsers = [
  {
    id: "user-1",
    name: "John Doe",
    email: "john@platform.com",
    role: "Super Admin",
    avatar: "/avatars/john.jpg",
  },
  {
    id: "user-2",
    name: "Jane Smith",
    email: "jane@platform.com",
    role: "Admin",
    avatar: "/avatars/jane.jpg",
  },
  {
    id: "user-3",
    name: "Alex Johnson",
    email: "alex@tenant.com",
    role: "Tenant Admin",
    avatar: "/avatars/alex.jpg",
  },
  // Add more users
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("general");
  const [selectedUserId, setSelectedUserId] = useState(mockUsers[0].id); // Default to first user (self)
  const [searchUserQuery, setSearchUserQuery] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: mockUsers[0].name,
    email: mockUsers[0].email,
    role: mockUsers[0].role,
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorEnabled: true,
    emailNotifications: true,
    smsNotifications: false,
    // Add more fields
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleChange = (name: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: !prev[name as keyof typeof formData],
    }));
  };

  const handleSave = (section: string) => {
    // Implement save logic (API call with selectedUserId)
    console.log(`Saving ${section} for user ${selectedUserId}:`, formData);
  };

  const handleUserSelect = (userId: string) => {
    const user = mockUsers.find((u) => u.id === userId);
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
        twoFactorEnabled: true, // Fetch real data
        emailNotifications: true,
        smsNotifications: false,
      });
      setSelectedUserId(userId);
    }
  };

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchUserQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchUserQuery.toLowerCase()),
  );

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "profile", label: "Profiles", icon: UserCircle },
    { id: "users", label: "Users", icon: Users },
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
            Manage system configurations, user profiles, and more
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
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 md:p-8">
          {activeTab === "profile" && (
            <div className="space-y-10">
              <h2 className="text-2xl font-semibold text-gray-900">
                Profile Management
              </h2>

              {/* User Selector */}
              <div className="relative max-w-md">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="text"
                  value={searchUserQuery}
                  onChange={(e) => setSearchUserQuery(e.target.value)}
                  placeholder="Search users by name or email..."
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                />
                {searchUserQuery && (
                  <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {filteredUsers.length === 0 ? (
                      <p className="px-4 py-3 text-sm text-gray-500">
                        No users found
                      </p>
                    ) : (
                      filteredUsers.map((user) => (
                        <button
                          key={user.id}
                          onClick={() => {
                            handleUserSelect(user.id);
                            setSearchUserQuery("");
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 border-b last:border-none"
                        >
                          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-700">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {user.email}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Selected User Info */}
              <div className="border-b pb-8 mb-8">
                <h3 className="text-xl font-medium text-gray-900 mb-6 flex items-center gap-2">
                  <UserCircle size={20} className="text-red-600" />
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Role
                    </label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                    >
                      <option>Super Admin</option>
                      <option>Admin</option>
                      <option>Tenant Admin</option>
                      <option>User</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Avatar
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center">
                        {/* Avatar preview */}
                      </div>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                        Upload New
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => handleSave("personal")}
                    className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    <Save size={18} />
                    Save Personal Info
                  </button>
                </div>
              </div>

              {/* Password Update */}
              <div className="border-b pb-8 mb-8">
                <h3 className="text-xl font-medium text-gray-900 mb-6 flex items-center gap-2">
                  <Lock size={20} className="text-red-600" />
                  Password Update
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Password
                    </label>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-10 text-gray-500"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => handleSave("password")}
                    className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    <Save size={18} />
                    Update Password
                  </button>
                </div>
              </div>

              {/* Notification Preferences */}
              <div className="border-b pb-8 mb-8">
                <h3 className="text-xl font-medium text-gray-900 mb-6 flex items-center gap-2">
                  <Bell size={20} className="text-red-600" />
                  Notification Preferences
                </h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Mail size={20} className="text-gray-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Email Notifications
                        </p>
                        <p className="text-xs text-gray-500">
                          Receive alerts via email
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleChange("emailNotifications")}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        formData.emailNotifications
                          ? "bg-red-600"
                          : "bg-gray-200"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                          formData.emailNotifications
                            ? "translate-x-6"
                            : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Smartphone size={20} className="text-gray-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          SMS Notifications
                        </p>
                        <p className="text-xs text-gray-500">
                          Receive alerts via text message
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleChange("smsNotifications")}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        formData.smsNotifications ? "bg-red-600" : "bg-gray-200"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                          formData.smsNotifications
                            ? "translate-x-6"
                            : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => handleSave("notifications")}
                    className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    <Save size={18} />
                    Save Preferences
                  </button>
                </div>
              </div>

              {/* Security Settings for User */}
              <div className="border-b pb-8 mb-8">
                <h3 className="text-xl font-medium text-gray-900 mb-6 flex items-center gap-2">
                  <ShieldCheck size={20} className="text-red-600" />
                  Security Options
                </h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Lock size={20} className="text-gray-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Two-Factor Authentication
                        </p>
                        <p className="text-xs text-gray-500">
                          Add extra security layer
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleChange("twoFactorEnabled")}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        formData.twoFactorEnabled ? "bg-red-600" : "bg-gray-200"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                          formData.twoFactorEnabled
                            ? "translate-x-6"
                            : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">
                      Active Sessions
                    </h4>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                        <div>
                          <p className="text-sm text-gray-900">
                            Chrome on Windows
                          </p>
                          <p className="text-xs text-gray-500">
                            Last active: 2 hours ago
                          </p>
                        </div>
                        <button className="text-red-600 hover:text-red-700">
                          <LogOut size={16} />
                        </button>
                      </div>
                      {/* Add more sessions */}
                    </div>
                    <button className="mt-4 text-sm text-red-600 hover:text-red-700 font-medium">
                      Log out all sessions
                    </button>
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => handleSave("security")}
                    className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    <Save size={18} />
                    Save Security Settings
                  </button>
                </div>
              </div>

              {/* Additional Profile Sections */}
              <div>
                <h3 className="text-xl font-medium text-gray-900 mb-6 flex items-center gap-2">
                  <CreditCard size={20} className="text-red-600" />
                  Billing Information
                </h3>
                {/* Add billing details, payment methods, etc. */}
                <p className="text-sm text-gray-600">
                  Manage subscription and payment details for this user.
                </p>
                {/* Implement controls */}
              </div>
            </div>
          )}

          {/* Other tabs remain the same */}
          {activeTab === "general" && (
            // ... (keep previous general tab content)
            <div></div>
          )}
          {/* Similarly for others */}
        </div>
      </div>
    </div>
  );
}
