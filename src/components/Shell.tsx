"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  FileSpreadsheet,
  ShoppingCart,
  Truck,
  Warehouse,
  Cog,
  Receipt,
  Sparkles,
  BarChart3,
  Settings,
  Search,
  Bell,
  Plus,
  ChevronDown,
  Sun,
  Moon,
  CheckSquare,
  MessageSquare,
  HelpCircle,
  LogOut,
  User,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui";
import { ToastContainer, ToastMessage } from "@/components/ui";
import { useToasts } from "@/lib/use-toasts";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: Building2 },
  { href: "/boq", label: "BOQs", icon: FileSpreadsheet },
  { href: "/procurement", label: "Procurement", icon: ShoppingCart },
  { href: "/suppliers", label: "Suppliers", icon: Truck },
  { href: "/warehouse", label: "Warehouse", icon: Warehouse },
  { href: "/equipment", label: "Equipment", icon: Cog },
  { href: "/budget", label: "Budget", icon: Receipt },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Shell({
  children,
  pageTitle,
  breadcrumbs,
  topbarRight,
}: {
  children: ReactNode;
  pageTitle?: string;
  breadcrumbs?: { label: string; onClick?: () => void }[];
  topbarRight?: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [dark, setDark] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toasts, dismiss } = useToasts();

  return (
    <div
      className={cn(
        "min-h-screen flex bg-[#F8FAFC]",
        dark && "dark bg-[#0B1220]"
      )}
    >
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-50 h-screen w-[248px] bg-[#0F172A] text-slate-300 flex flex-col shrink-0 transition-transform duration-200",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800/80 shrink-0">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 group"
            onClick={() => setMobileOpen(false)}
          >
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#1E3A8A] to-[#3B5BDB] flex items-center justify-center shadow-[0_2px_6px_rgba(30,58,138,0.4)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4 text-white"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M3 21V9L12 3L21 9V21" strokeLinecap="round" />
                <path d="M9 21V14H15V21" strokeLinecap="round" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-white font-semibold text-[15px] tracking-tight">
                ConstructFlow
              </div>
              <div className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">
                AI Platform
              </div>
            </div>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white p-1"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 px-3 mb-2">
            Workspace
          </div>
          <div className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname?.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 group",
                    active
                      ? "bg-[#1E3A8A] text-white shadow-[0_1px_0_rgba(255,255,255,0.05)_inset,0_2px_4px_rgba(0,0,0,0.2)]"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  )}
                >
                  <Icon
                    size={16}
                    className={cn(
                      "shrink-0 transition-colors",
                      active ? "text-white" : "text-slate-400 group-hover:text-white"
                    )}
                    strokeWidth={2}
                  />
                  <span className="flex-1">{item.label}</span>
                  {item.href === "/notifications" && (
                    <span className="bg-[#F59E0B] text-white text-[10px] font-semibold px-1.5 py-0.5 rounded num">
                      3
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="mt-6 mx-3 p-3 rounded-lg bg-gradient-to-br from-[#1E3A8A]/20 to-[#3B5BDB]/10 border border-[#1E3A8A]/30">
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles size={12} className="text-[#F59E0B]" />
              <span className="text-[11px] font-semibold text-white">AI Credits</span>
            </div>
            <div className="text-[10px] text-slate-400 mb-2">
              2,840 / 5,000 queries this month
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#3B5BDB] to-[#F59E0B] rounded-full"
                style={{ width: "56.8%" }}
              />
            </div>
            <button
              onClick={() => router.push("/settings")}
              className="mt-2.5 w-full text-[11px] font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md py-1.5 transition-colors"
            >
              Upgrade plan
            </button>
          </div>
        </nav>

        <div className="border-t border-slate-800/80 p-3 shrink-0">
          <div className="flex items-center gap-2.5 p-2 rounded-md hover:bg-slate-800/60 transition-colors cursor-pointer">
            <Avatar name="Layla Hassan" size={32} />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">
                Layla Hassan
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                Procurement Lead
              </div>
            </div>
            <ChevronDown size={14} className="text-slate-500" />
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E5E7EB] h-16 shrink-0">
          <div className="h-full px-6 flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-[#6B7280] hover:text-[#111827] p-1 -ml-1"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
                />
                <input
                  type="text"
                  placeholder="Search projects, suppliers, BOQ items…"
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
                  className="w-full h-9 pl-9 pr-16 bg-slate-50 border border-transparent rounded-md text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] transition-all"
                />
                <kbd className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 h-5 px-1.5 items-center text-[10px] text-[#6B7280] bg-white border border-[#E5E7EB] rounded font-medium num">
                  ⌘K
                </kbd>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {topbarRight}
              <button
                onClick={() => setDark(!dark)}
                className="w-9 h-9 rounded-md text-[#6B7280] hover:text-[#111827] hover:bg-slate-100 flex items-center justify-center transition-colors"
                aria-label="Toggle theme"
              >
                {dark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <Link
                href="/notifications"
                className="relative w-9 h-9 rounded-md text-[#6B7280] hover:text-[#111827] hover:bg-slate-100 flex items-center justify-center transition-colors"
                aria-label="Notifications"
              >
                <Bell size={16} />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#DC2626] rounded-full" />
              </Link>
              <button
                onClick={() => router.push("/projects")}
                className="ml-1 h-9 px-3 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white text-sm font-medium rounded-md flex items-center gap-1.5 transition-colors"
              >
                <Plus size={14} strokeWidth={2.5} />
                <span className="hidden sm:inline">Quick Create</span>
              </button>
              <div className="ml-1 pl-2 border-l border-[#E5E7EB]">
                <Link
                  href="/settings"
                  className="block"
                  aria-label="Profile"
                >
                  <Avatar name="Layla Hassan" size={32} />
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Page header */}
        {(pageTitle || breadcrumbs) && (
          <div className="px-6 pt-5 pb-3 border-b border-[#E5E7EB] bg-white">
            {breadcrumbs && (
              <div className="text-xs text-[#6B7280] mb-2 flex items-center gap-1.5">
                {breadcrumbs.map((b, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    {i > 0 && <span className="text-[#D1D5DB]">/</span>}
                    {b.onClick ? (
                      <button
                        onClick={b.onClick}
                        className="hover:text-[#1E3A8A] transition-colors"
                      >
                        {b.label}
                      </button>
                    ) : (
                      <span>{b.label}</span>
                    )}
                  </span>
                ))}
              </div>
            )}
            {pageTitle && (
              <h1 className="text-xl font-semibold text-[#111827] tracking-tight">
                {pageTitle}
              </h1>
            )}
          </div>
        )}

        <main className="flex-1 px-6 py-6 min-w-0">{children}</main>
      </div>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
