"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { getDashboardPath } from "@/lib/redirect";
import { useState, useEffect } from "react";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, role, loading } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goToDashboard = () => {
    if (!role) return;
    router.push(getDashboardPath(role));
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/security", label: "Security" },
    { href: "/compliance", label: "Compliance" },
    { href: "/pricing", label: "Pricing" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 border-b border-white/10 ${scrolled
        ? "shadow-lg shadow-blue-500/20"
        : ""
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* LEFT - Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 font-bold text-xl transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden group-hover:scale-110 transition-all duration-300">
              <img src="/logo.png" alt="LeadVox AI Logo" className="w-full h-full object-contain" />
            </div>
            <span className="bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
              LeadVox AI
            </span>
          </Link>

          {/* RIGHT - Navigation + Auth */}
          <div className="hidden md:flex items-center gap-6">
            {/* Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-all duration-300 ${isActive(link.href)
                  ? "text-white font-semibold"
                  : "text-gray-100 hover:text-white"
                  }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Auth Buttons */}
            {!loading && isAuthenticated ? (
              <button
                onClick={goToDashboard}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50"
              >
                Dashboard
              </button>
            ) : (
              <Link
                href="/auth/login"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-gray-50 hover:bg-white border border-gray-200 transition-all duration-300"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-blue-600 rounded-full transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-blue-600 rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""
                  }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-blue-600 rounded-full transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${mobileMenuOpen ? "max-h-96 mt-4" : "max-h-0"
            }`}
        >
          <div className="bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${isActive(link.href)
                  ? "bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-gray-900 border border-purple-500/30"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-2 border-t border-gray-200 space-y-2">
              {!loading && isAuthenticated ? (
                <button
                  onClick={() => {
                    goToDashboard();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl text-gray-900 font-semibold transition-all duration-300"
                >
                  Dashboard
                </button>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full px-4 py-3 text-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl font-medium transition-all duration-300"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl text-gray-900 font-semibold text-center transition-all duration-300"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
