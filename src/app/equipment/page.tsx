"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  Wrench,
  Fuel,
  Calendar,
  User,
  MapPin,
  Filter,
  Download,
  AlertTriangle,
  CheckCircle2,
  Settings as SettingsIcon,
  MoreHorizontal,
  Activity,
  TrendingUp,
  Clock,
  ChevronRight,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Input,
  Badge,
  Tabs,
  Select,
  ProgressBar,
  Dropdown,
  DropdownItem,
  Avatar,
  Modal,
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import {
  equipment,
  projects,
  formatCurrency,
  formatNumber,
} from "@/lib/data";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from "recharts";
import { useToasts } from "@/lib/use-toasts";

export default function EquipmentPage() {
  const router = useRouter();
  const { push } = useToasts();
  const [tab, setTab] = useState("fleet");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");
  const [selected, setSelected] = useState<typeof equipment[0] | null>(null);

  const filtered = equipment.filter((e) => {
    if (statusFilter !== "all" && e.status !== statusFilter) return false;
    if (projectFilter !== "all" && e.projectId !== Number(projectFilter))
      return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !e.name.toLowerCase().includes(q) &&
        !e.code.toLowerCase().includes(q) &&
        !e.operator.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  const stats = {
    total: equipment.length,
    operational: equipment.filter((e) => e.status === "operational").length,
    maintenance: equipment.filter((e) => e.status === "maintenance").length,
    breakdown: equipment.filter((e) => e.status === "breakdown").length,
    avgUtil:
      equipment.reduce((s, e) => s + e.availability, 0) / equipment.length,
  };

  const statusDistribution = [
    {
      name: "Operational",
      value: stats.operational,
      color: "#22C55E",
    },
    { name: "Maintenance", value: stats.maintenance, color: "#F59E0B" },
    { name: "Idle", value: equipment.filter((e) => e.status === "idle").length, color: "#9CA3AF" },
    { name: "Breakdown", value: stats.breakdown, color: "#DC2626" },
  ];

  const utilizationData = [
    { day: "Mon", util: 78 },
    { day: "Tue", util: 82 },
    { day: "Wed", util: 88 },
    { day: "Thu", util: 85 },
    { day: "Fri", util: 91 },
    { day: "Sat", util: 72 },
    { day: "Sun", util: 58 },
  ];

  return (
    <Shell
      pageTitle="Equipment"
      breadcrumbs={[{ label: "Workspace" }, { label: "Equipment" }]}
    >
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Total Fleet
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {stats.total}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Operational
          </div>
          <div className="text-xl font-semibold num text-[#22C55E]">
            {stats.operational}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Maintenance
          </div>
          <div className="text-xl font-semibold num text-[#F59E0B]">
            {stats.maintenance}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Breakdown
          </div>
          <div className="text-xl font-semibold num text-[#DC2626]">
            {stats.breakdown}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Avg Utilization
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {stats.avgUtil.toFixed(0)}%
          </div>
        </div>
      </div>

      <Card>
        <div className="px-5 pt-4">
          <Tabs
            tabs={[
              { value: "fleet", label: "Fleet", count: filtered.length },
              { value: "maintenance", label: "Maintenance" },
              { value: "calendar", label: "Schedule" },
            ]}
            value={tab}
            onChange={setTab}
          />
        </div>

        {tab === "fleet" && (
          <>
            <div className="px-5 py-3 border-b border-[#E5E7EB] flex items-center gap-2 flex-wrap">
              <div className="flex-1 min-w-[240px] max-w-md">
                <Input
                  placeholder="Search machines, codes, operators…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  leftIcon={<Search size={14} />}
                />
              </div>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-40"
              >
                <option value="all">All Statuses</option>
                <option value="operational">Operational</option>
                <option value="maintenance">Maintenance</option>
                <option value="idle">Idle</option>
                <option value="breakdown">Breakdown</option>
              </Select>
              <Select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="w-44"
              >
                <option value="all">All Projects</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code}
                  </option>
                ))}
              </Select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-slate-50/50">
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Machine
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Project
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Operator
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Status
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase w-36">
                      Fuel
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase w-36">
                      Availability
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Next Service
                    </th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((e) => {
                    const project = projects.find((p) => p.id === e.projectId);
                    return (
                      <tr
                        key={e.id}
                        onClick={() => setSelected(e)}
                        className="border-b border-[#E5E7EB] hover:bg-slate-50 cursor-pointer transition-colors"
                      >
                        <td className="px-5 py-3">
                          <div className="num font-medium text-[#1E3A8A] text-[11px]">
                            {e.code}
                          </div>
                          <div className="text-sm font-medium text-[#111827]">
                            {e.name}
                          </div>
                          <div className="text-[10px] text-[#6B7280]">
                            {e.type}
                          </div>
                        </td>
                        <td className="px-5 py-3 text-[#374151] text-xs max-w-[180px] truncate">
                          {project?.code}
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <Avatar name={e.operator} size={24} />
                            <span className="text-xs text-[#374151]">
                              {e.operator}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <Badge
                            variant={
                              e.status === "operational"
                                ? "success"
                                : e.status === "maintenance"
                                ? "warning"
                                : e.status === "breakdown"
                                ? "danger"
                                : "neutral"
                            }
                          >
                            {e.status}
                          </Badge>
                        </td>
                        <td className="px-5 py-3 w-36">
                          <div className="flex items-center gap-2">
                            <Fuel
                              size={11}
                              className={
                                e.fuel < 30
                                  ? "text-[#DC2626]"
                                  : e.fuel < 50
                                  ? "text-[#F59E0B]"
                                  : "text-[#6B7280]"
                              }
                            />
                            <ProgressBar
                              value={e.fuel}
                              color={
                                e.fuel < 30
                                  ? "#DC2626"
                                  : e.fuel < 50
                                  ? "#F59E0B"
                                  : "#22C55E"
                              }
                              size="sm"
                              className="flex-1"
                            />
                            <span className="text-[10px] num font-semibold w-7 text-right">
                              {e.fuel}%
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3 w-36">
                          <ProgressBar
                            value={e.availability}
                            color={
                              e.availability > 80
                                ? "#22C55E"
                                : e.availability > 50
                                ? "#F59E0B"
                                : "#DC2626"
                            }
                            size="sm"
                          />
                        </td>
                        <td className="px-5 py-3 text-xs num text-[#6B7280]">
                          {e.nextMaintenance}
                        </td>
                        <td className="px-5 py-3">
                          <Dropdown
                            trigger={
                              <button
                                onClick={(ev) => ev.stopPropagation()}
                                className="text-[#9CA3AF] hover:text-[#111827] p-1"
                              >
                                <MoreHorizontal size={15} />
                              </button>
                            }
                          >
                            <DropdownItem>Schedule service</DropdownItem>
                            <DropdownItem>Reassign operator</DropdownItem>
                            <DropdownItem>Log hours</DropdownItem>
                            <DropdownItem>View history</DropdownItem>
                          </Dropdown>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === "maintenance" && (
          <div className="p-5">
            <div className="space-y-2">
              {equipment
                .sort(
                  (a, b) =>
                    new Date(a.nextMaintenance).getTime() -
                    new Date(b.nextMaintenance).getTime()
                )
                .map((e) => {
                  const project = projects.find((p) => p.id === e.projectId);
                  const days =
                    Math.ceil(
                      (new Date(e.nextMaintenance).getTime() - Date.now()) /
                        (1000 * 60 * 60 * 24)
                    ) || 0;
                  const urgent = days <= 7;
                  return (
                    <div
                      key={e.id}
                      className={`flex items-center gap-3 p-3 border rounded-md ${
                        urgent
                          ? "border-[#FECACA] bg-[#FEF2F2]"
                          : "border-[#E5E7EB]"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-md flex items-center justify-center ${
                          urgent
                            ? "bg-[#FEE2E2] text-[#DC2626]"
                            : "bg-slate-100 text-[#6B7280]"
                        }`}
                      >
                        <Wrench size={15} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-[#111827]">
                          {e.name}
                        </div>
                        <div className="text-[11px] text-[#6B7280] num">
                          {e.code} · {project?.code} ·{" "}
                          {formatNumber(e.hours)} operating hours
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`text-xs font-semibold num ${
                            urgent ? "text-[#DC2626]" : "text-[#374151]"
                          }`}
                        >
                          {days > 0 ? `in ${days} days` : "Overdue"}
                        </div>
                        <div className="text-[10px] text-[#6B7280] num">
                          {e.nextMaintenance}
                        </div>
                      </div>
                      <Button variant="secondary" size="sm">
                        Schedule
                      </Button>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {tab === "calendar" && (
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-[#111827]">
                January 2025
              </h3>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm">
                  Today
                </Button>
                <Button variant="ghost" size="sm">
                  ‹
                </Button>
                <Button variant="ghost" size="sm">
                  ›
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-xs">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <div
                  key={d}
                  className="text-center text-[10px] font-semibold text-[#6B7280] py-2"
                >
                  {d}
                </div>
              ))}
              {Array.from({ length: 35 }).map((_, i) => {
                const day = i - 2;
                const isToday = day === 28;
                const hasEvent = [3, 5, 8, 12, 15, 18, 22, 25, 28].includes(day);
                return (
                  <div
                    key={i}
                    className={`aspect-square border border-[#E5E7EB] rounded-md p-1.5 ${
                      day < 1 || day > 31
                        ? "bg-slate-50/50"
                        : isToday
                        ? "bg-[#EEF2FF] border-[#C7D2FE]"
                        : "bg-white"
                    }`}
                  >
                    {day > 0 && day <= 31 && (
                      <>
                        <div
                          className={`text-[10px] num ${
                            isToday
                              ? "font-bold text-[#1E3A8A]"
                              : "text-[#374151]"
                          }`}
                        >
                          {day}
                        </div>
                        {hasEvent && (
                          <div className="mt-1 space-y-0.5">
                            <div className="h-1 bg-[#F59E0B] rounded-full" />
                            <div className="h-1 bg-[#1E3A8A] rounded-full" />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-4 text-[11px] text-[#6B7280]">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-1 rounded-full bg-[#F59E0B]" />
                Maintenance
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-1 rounded-full bg-[#1E3A8A]" />
                Inspection
              </div>
            </div>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        <Card>
          <CardHeader title="Fleet Status" />
          <CardBody>
            <div style={{ width: "100%", height: 200 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "#fff",
                      border: "1px solid #E5E7EB",
                      borderRadius: 6,
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              {statusDistribution.map((s) => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: s.color }}
                  />
                  <span className="text-[#374151] flex-1">{s.name}</span>
                  <span className="num font-semibold text-[#111827]">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Daily Utilization"
              description="Average across fleet — last 7 days"
            />
            <CardBody className="pt-2">
              <div style={{ width: "100%", height: 220 }}>
                <ResponsiveContainer>
                  <LineChart data={utilizationData} margin={{ top: 10, right: 5, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke="#E5E7EB" vertical={false} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6B7280" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6B7280" }} tickFormatter={(v) => `${v}%`} />
                    <Tooltip
                      contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 6, fontSize: 12 }}
                      formatter={(v) => `${v}%`}
                    />
                    <Line
                      type="monotone"
                      dataKey="util"
                      stroke="#1E3A8A"
                      strokeWidth={2.5}
                      dot={{ fill: "#1E3A8A", r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Equipment detail */}
      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.name}
        description={selected?.code}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button
              variant="secondary"
              leftIcon={<Wrench size={14} />}
              onClick={() => {
                push(
                  `Service scheduled for ${selected?.code}`,
                  "Maintenance team notified",
                  "success"
                );
                setSelected(null);
              }}
            >
              Schedule Service
            </Button>
            <Button variant="primary">Log Activity</Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-50 border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Type
                </div>
                <div className="text-sm font-semibold text-[#111827]">
                  {selected.type}
                </div>
              </div>
              <div className="bg-slate-50 border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Operating Hours
                </div>
                <div className="text-sm font-semibold num text-[#111827]">
                  {formatNumber(selected.hours)}
                </div>
              </div>
              <div className="bg-slate-50 border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Daily Cost
                </div>
                <div className="text-sm font-semibold num text-[#111827]">
                  {formatCurrency(selected.cost, true)}
                </div>
              </div>
              <div className="bg-slate-50 border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Status
                </div>
                <Badge
                  variant={
                    selected.status === "operational"
                      ? "success"
                      : selected.status === "maintenance"
                      ? "warning"
                      : selected.status === "breakdown"
                      ? "danger"
                      : "neutral"
                  }
                >
                  {selected.status}
                </Badge>
              </div>
            </div>

            <div className="border border-[#E5E7EB] rounded-md p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#374151]">
                  Fuel Level
                </span>
                <span className="text-xs num font-semibold text-[#111827]">
                  {selected.fuel}%
                </span>
              </div>
              <ProgressBar
                value={selected.fuel}
                color={
                  selected.fuel < 30
                    ? "#DC2626"
                    : selected.fuel < 50
                    ? "#F59E0B"
                    : "#22C55E"
                }
              />
            </div>

            <div className="border border-[#E5E7EB] rounded-md p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#374151]">
                  Availability
                </span>
                <span className="text-xs num font-semibold text-[#111827]">
                  {selected.availability}%
                </span>
              </div>
              <ProgressBar
                value={selected.availability}
                color={
                  selected.availability > 80
                    ? "#22C55E"
                    : selected.availability > 50
                    ? "#F59E0B"
                    : "#DC2626"
                }
              />
            </div>

            <div>
              <div className="text-xs font-semibold text-[#111827] mb-2">
                Service History
              </div>
              <div className="space-y-2">
                {[
                  { d: "Dec 22, 2024", t: "500-hour service", c: 1840 },
                  { d: "Nov 10, 2024", t: "Oil change & filter", c: 320 },
                  { d: "Sep 28, 2024", t: "Hydraulic system repair", c: 2100 },
                ].map((h, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2.5 border border-[#E5E7EB] rounded-md text-xs"
                  >
                    <div className="w-7 h-7 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center">
                      <Wrench size={12} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[#111827] font-medium">{h.t}</div>
                      <div className="text-[10px] text-[#6B7280] num">
                        {h.d}
                      </div>
                    </div>
                    <div className="num font-medium text-[#111827]">
                      {formatCurrency(h.c, true)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Shell>
  );
}
