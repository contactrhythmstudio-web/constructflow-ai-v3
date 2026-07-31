"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  CheckCheck,
  Filter,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  ShoppingCart,
  FileText,
  TrendingUp,
  Settings as SettingsIcon,
} from "lucide-react";
import { Card, CardHeader, CardBody, Button, Badge, Tabs } from "@/components/ui";
import { Shell } from "@/components/Shell";
import { notifications, activities, formatCurrency } from "@/lib/data";

const extendedNotifications = [
  ...notifications,
  {
    id: 6,
    title: "AI generated new cost forecast",
    description: "Portfolio forecast updated for Q1 2025",
    type: "ai",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 7,
    title: "Equipment maintenance due",
    description: "Caterpillar D8T Bulldozer — service in 3 days",
    type: "alert",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 8,
    title: "Invoice approved",
    description: "INV-2025-0084 from Saudi Readymix — $480K",
    type: "success",
    time: "2 days ago",
    unread: false,
  },
  {
    id: 9,
    title: "BOQ revision requested",
    description: "Marina Heights — Facade category needs review",
    type: "update",
    time: "3 days ago",
    unread: false,
  },
  {
    id: 10,
    title: "Supplier score updated",
    description: "RAK Ceramics rating increased to 4.6",
    type: "ai",
    time: "4 days ago",
    unread: false,
  },
];

export default function NotificationsPage() {
  const router = useRouter();
  const [tab, setTab] = useState("all");
  const [readIds, setReadIds] = useState<Set<number>>(
    new Set(extendedNotifications.filter((n) => !n.unread).map((n) => n.id))
  );

  const filtered = extendedNotifications.filter((n) => {
    if (tab === "unread") return !readIds.has(n.id);
    if (tab === "approvals") return n.type === "approval";
    if (tab === "alerts") return n.type === "alert";
    return true;
  });

  const markAllRead = () => {
    setReadIds(new Set(extendedNotifications.map((n) => n.id)));
  };

  return (
    <Shell
      pageTitle="Notifications"
      breadcrumbs={[{ label: "Workspace" }, { label: "Notifications" }]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <Card>
            <div className="px-5 pt-4 flex items-center justify-between flex-wrap gap-3">
              <Tabs
                tabs={[
                  {
                    value: "all",
                    label: "All",
                    count: extendedNotifications.length,
                  },
                  {
                    value: "unread",
                    label: "Unread",
                    count: extendedNotifications.filter((n) => !readIds.has(n.id)).length,
                  },
                  { value: "approvals", label: "Approvals" },
                  { value: "alerts", label: "Alerts" },
                ]}
                value={tab}
                onChange={setTab}
              />
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<Filter size={12} />}
                >
                  Filter
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<CheckCheck size={12} />}
                  onClick={markAllRead}
                >
                  Mark all read
                </Button>
              </div>
            </div>

            <div className="divide-y divide-[#E5E7EB]">
              {filtered.map((n) => {
                const isRead = readIds.has(n.id);
                const Icon =
                  n.type === "approval"
                    ? CheckCircle2
                    : n.type === "alert"
                    ? AlertTriangle
                    : n.type === "success"
                    ? CheckCircle2
                    : n.type === "event"
                    ? Calendar
                    : n.type === "ai"
                    ? TrendingUp
                    : FileText;
                const color =
                  n.type === "alert"
                    ? "bg-[#FEF2F2] text-[#DC2626]"
                    : n.type === "approval"
                    ? "bg-[#EEF2FF] text-[#1E3A8A]"
                    : n.type === "success"
                    ? "bg-[#F0FDF4] text-[#22C55E]"
                    : n.type === "ai"
                    ? "bg-[#FFFBEB] text-[#F59E0B]"
                    : "bg-slate-100 text-[#6B7280]";
                return (
                  <div
                    key={n.id}
                    onClick={() => {
                      setReadIds((prev) => new Set(prev).add(n.id));
                      if (n.type === "approval") router.push("/procurement");
                      if (n.type === "alert") router.push("/warehouse");
                    }}
                    className={`flex items-start gap-3 p-4 cursor-pointer transition-colors ${
                      isRead ? "hover:bg-slate-50" : "bg-[#F8FAFC] hover:bg-[#EEF2FF]"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${color}`}
                    >
                      <Icon size={15} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          className={`text-sm leading-snug ${
                            isRead
                              ? "font-normal text-[#374151]"
                              : "font-semibold text-[#111827]"
                          }`}
                        >
                          {n.title}
                        </h4>
                        {!isRead && (
                          <span className="w-2 h-2 rounded-full bg-[#1E3A8A] shrink-0 mt-1.5" />
                        )}
                      </div>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        {n.description}
                      </p>
                      <div className="text-[10px] text-[#9CA3AF] mt-1.5 num">
                        {n.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Notification Settings" />
            <CardBody className="text-sm space-y-3">
              {[
                { l: "Purchase Order updates", d: true },
                { l: "Stock alerts", d: true },
                { l: "AI insights", d: true },
                { l: "Meeting reminders", d: true },
                { l: "Equipment maintenance", d: false },
                { l: "BOQ revisions", d: true },
                { l: "Daily digest", d: false },
              ].map((s, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-1.5"
                >
                  <span className="text-xs text-[#374151]">{s.l}</span>
                  <button
                    className={`relative w-9 h-5 rounded-full transition-colors ${
                      s.d ? "bg-[#1E3A8A]" : "bg-slate-200"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                        s.d ? "translate-x-[18px]" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              ))}
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                leftIcon={<SettingsIcon size={12} />}
                onClick={() => router.push("/settings")}
              >
                Advanced settings
              </Button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Recent Activity" />
            <div className="divide-y divide-[#E5E7EB]">
              {activities.slice(0, 4).map((a) => (
                <div key={a.id} className="p-3.5">
                  <p className="text-xs text-[#111827] font-medium leading-snug">
                    {a.title}
                  </p>
                  <p className="text-[10px] text-[#6B7280] mt-1 num">
                    {a.actor} · {a.timestamp}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Shell>
  );
}
