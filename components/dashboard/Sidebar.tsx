"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  DollarSign,
  Building2,
  Radio,
  Settings,
  Shield,
  ClipboardList,
  Activity,
  FileSearch,
  ChevronRight,
  ChevronLeft,
  X,
  Cog,
  User
} from "lucide-react";

const links = [
  {
    name: "Dashboard",
    href: "/super-admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Companies",
    href: "/super-admin/companies",
    icon: Building2,
  },
  {
    name: "Telecom",
    href: "/super-admin/telecom",
    icon: Radio,
  },
  {
    name: "Tenants",
    href: "/super-admin/tenants",
    icon: Users,
  },
  {
    name: "Automation",
    href: "/super-admin/automation-control",
    icon: Activity,
  },
  {
    name: "Compliance",
    href: "/super-admin/compliance",
    icon: ClipboardList,
  },
  {
    name: "Billing",
    href: "/super-admin/billing",
    icon: DollarSign,
  },
  {
    name: "Security",
    href: "/super-admin/security-privacy",
    icon: Shield,
  },
  {
    name: "Maintenance",
    href: "/super-admin/maintenance",
    icon: Settings,
  },
  {
    name: "Audit Logs",
    href: "/super-admin/audit-logs",
    icon: FileSearch,
  },
  {
    name: "Profile Settings",
    href: "/super-admin/profile",
    icon: User,
  },
  {
    name: "Settings",
    href: "/super-admin/settings",
    icon: Cog,
  },
];

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapse: () => void;
  onMobileClose: () => void;
}

export default function Sidebar({
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onMobileClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop / Tablet Sidebar */}
      <aside
        className={`
          hidden md:block
          border-r border-gray-200 bg-white
          transition-all duration-300 ease-in-out
          ${isCollapsed ? "w-20" : "w-72"}
          relative h-full overflow-hidden
        `}
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between  px-5">
          {!isCollapsed && (
            <h2 className="text-xl font-bold text-gray-900">Super Admin</h2>
          )}
          <button
            onClick={onToggleCollapse}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight size={20} />
            ) : (
              <ChevronLeft size={20} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-2 px-3">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  group relative flex items-center rounded-lg px-3 my-1 py-3 transition-all
                  ${
                    isActive
                      ? "bg-red-50 text-red-700 font-medium border-l-4 border-red-600"
                      : "text-gray-700 hover:bg-gray-100"
                  }
                  ${isCollapsed ? "justify-center" : "gap-3"}
                `}
              >
                <Icon size={20} className={isCollapsed ? "mx-auto" : ""} />

                {!isCollapsed && <span>{link.name}</span>}

                {/* Tooltip when collapsed */}
                {isCollapsed && (
                  <div
                    className="
                      pointer-events-none absolute left-full ml-3 whitespace-nowrap
                      rounded bg-gray-900 px-3 py-1.5 text-sm text-white opacity-0
                       transition-opacity group-hover:opacity-100 z-50
                    "
                  >
                    {link.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Drawer */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:hidden 
        `}
      >
        <div className="flex h-16 items-center justify-between border-b px-6">
          <h2 className="text-xl font-bold text-gray-900">Super Admin</h2>
          <button
            onClick={onMobileClose}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="mt-4 px-4 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onMobileClose}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg text-base
                  ${
                    isActive
                      ? "bg-red-50 text-red-700 font-medium"
                      : "text-gray-700 hover:bg-gray-50"
                  }
                `}
              >
                <Icon size={22} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
