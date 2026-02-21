"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import {
  Menu,
  LogOut,
  Bell,
  Search,
  ChevronLeft,
  UserCircle,
  Settings,
  HelpCircle,
  ChevronDown,
} from "lucide-react";
import Image from "next/image";

interface TopbarProps {
  onMenuClick: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Topbar({
  onMenuClick,
  isCollapsed,
  onToggleCollapse,
}: TopbarProps) {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const notifications = [
    { id: 1, message: "New tenant registered", time: "2 hours ago" },
    { id: 2, message: "Billing overdue for Tenant X", time: "1 day ago" },
    { id: 3, message: "Maintenance request approved", time: "3 days ago" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching:", searchQuery);
    // Add real search logic here (redirect, global filter, etc.)
  };

  // Mock user data – in real app, come from auth context
  const displayName = user?.name || "Abhishek";
  const email = user?.email || "abhishek@platform.com";
  const role = user?.role || "Super Admin";
  const avatarUrl = user?.avatar || "/default-avatar.png"; // fallback image

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-gray-200 bg-white px-4 md:px-6 flex items-center justify-between ">
      {/* Left side - Mobile menu + collapse toggle */}
      <div className="flex items-center gap-3 md:gap-4 md:hidden">
        <button
          onClick={onMenuClick}
          className="md:hidden text-gray-700 hover:text-gray-900 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        <button
          onClick={onToggleCollapse}
          className="hidden md:flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            size={20}
            className={`transition-transform duration-200 ${
              isCollapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Center - Search (hidden on mobile) */}
      <form
        onSubmit={handleSearch}
        className="hidden md:flex flex-1 max-w-2xl "
      >
        <div className="relative w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tenants, logs, users, settings..."
            className="
              w-full pl-11 pr-10 py-2.5 bg-gray-50 border border-gray-300 
              rounded-lg text-sm placeholder-gray-500
              focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500
              transition-all duration-200
            "
          />
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
          />
        </div>
      </form>

      {/* Right side - Notifications + Profile */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-label="Notifications"
          >
            <Bell size={22} />
            {notifications.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow-sm">
                {notifications.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
              <div className="px-5 py-3.5 border-b bg-gray-50">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
              </div>
              <div className="max-h-[420px] overflow-y-auto divide-y divide-gray-100">
                {notifications.length === 0 ? (
                  <div className="px-6 py-10 text-center text-gray-500">
                    <Bell className="mx-auto h-10 w-10 text-gray-400 mb-3" />
                    <p className="text-sm">No new notifications</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="px-5 py-4 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-medium text-gray-900">
                        {notif.message}
                      </p>
                      <span className="text-xs text-gray-500 mt-1 block">
                        {notif.time}
                      </span>
                    </div>
                  ))
                )}
              </div>
              <div className="px-5 py-3 border-t bg-gray-50">
                <button className="w-full text-center text-sm text-red-600 hover:text-red-700 font-medium">
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="
              flex items-center gap-3 pl-2 pr-1 py-1.5 rounded-lg
              hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500
            "
            aria-expanded={showProfileMenu}
            aria-haspopup="true"
          >
            {/* Avatar */}
            <div className="relative h-9 w-9 rounded-full overflow-hidden border-2 border-white shadow-sm">
              {avatarUrl ? (
                <Image
                  src={avatarUrl}
                  alt={displayName}
                  width={36}
                  height={36}
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white font-semibold text-sm">
                  {displayName.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            {/* Name & Role */}
            <div className="hidden md:flex flex-col items-start text-left">
              <span className="text-sm font-medium text-gray-900">
                {displayName}
              </span>
              <span className="text-xs text-gray-500">{role}</span>
            </div>

            <ChevronDown size={16} className="text-gray-500 hidden md:block" />
          </button>

          {/* Profile Dropdown Menu */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-64 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
              {/* User Info Header */}
              <div className="px-5 py-4 border-b bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow">
                    {avatarUrl ? (
                      <Image
                        src={avatarUrl}
                        alt={displayName}
                        width={48}
                        height={48}
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white font-semibold text-lg">
                        {displayName.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{displayName}</p>
                    <p className="text-sm text-gray-500">{email}</p>
                    <p className="text-xs text-red-600 font-medium mt-0.5">
                      {role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-2">
                <button className="w-full px-5 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
                  <UserCircle size={18} className="text-gray-500" />
                  My Profile
                </button>
                <button className="w-full px-5 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
                  <Settings size={18} className="text-gray-500" />
                  Settings
                </button>
                <button className="w-full px-5 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
                  <HelpCircle size={18} className="text-gray-500" />
                  Help & Support
                </button>
              </div>

              {/* Logout */}
              <div className="border-t border-gray-100">
                <button
                  onClick={logout}
                  className="w-full px-5 py-3.5 text-left text-sm font-medium text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
                >
                  <LogOut size={18} />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
