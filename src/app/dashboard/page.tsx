"use client";

import { useRouter } from "next/navigation";
import {
  TrendingUp,
  TrendingDown,
  Building2,
  DollarSign,
  ShoppingCart,
  Truck,
  Users,
  Cog,
  ArrowUpRight,
  Plus,
  Sparkles,
  FileSpreadsheet,
  Receipt,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ChevronRight,
  Activity as ActivityIcon,
  Zap,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Badge,
  ProgressBar,
  StatCard,
  Avatar,
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import {
  projects,
  activities,
  aiInsights,
  formatCurrency,
  purchaseOrders,
  poStatusMeta,
  workforceAllocation,
  statusMeta,
} from "@/lib/data";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

const dashboardSpend = [
  { month: "Aug", planned: 8.2, actual: 7.8 },
  { month: "Sep", planned: 9.4, actual: 10.1 },
  { month: "Oct", planned: 11.8, actual: 11.2 },
  { month: "Nov", planned: 13.2, actual: 14.6 },
  { month: "Dec", planned: 15.4, actual: 14.9 },
  { month: "Jan", planned: 17.8, actual: 18.4 },
];

export default function DashboardPage() {
  const router = useRouter();

  const totalContract = projects.reduce((s, p) => s + p.contractValue, 0);
  const totalSpent = projects.reduce((s, p) => s + p.spent, 0);
  const activeProjects = projects.filter((p) => p.status === "in_progress").length;
  const pendingApprovals = purchaseOrders.filter(
    (p) => p.status === "pending_approval"
  ).length;
  const totalWorkers = projects.reduce((s, p) => s + p.workers, 0);

  return (
    <Shell
      pageTitle="Dashboard"
      breadcrumbs={[{ label: "Workspace" }, { label: "Dashboard" }]}
    >
      {/* Welcome / hero strip */}
      <div className="mb-6 flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-sm text-[#6B7280]">
            Good afternoon, Layla. Here's what's happening across your projects
            today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            leftIcon={<FileSpreadsheet size={14} />}
            onClick={() => router.push("/reports")}
          >
            View Reports
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus size={14} />}
            onClick={() => router.push("/projects")}
          >
            New Project
          </Button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Active Projects"
          value={activeProjects}
          change="+2 this month"
          changeType="up"
          icon={<Building2 size={16} />}
          onClick={() => router.push("/projects")}
        />
        <StatCard
          label="Total Contract Value"
          value={formatCurrency(totalContract, true)}
          change="+12.4%"
          changeType="up"
          icon={<DollarSign size={16} />}
          onClick={() => router.push("/budget")}
        />
        <StatCard
          label="Pending POs"
          value={pendingApprovals}
          change="Requires action"
          changeType="neutral"
          icon={<ShoppingCart size={16} />}
          onClick={() => router.push("/procurement")}
        />
        <StatCard
          label="Workforce"
          value={totalWorkers.toLocaleString()}
          change="+340 this week"
          changeType="up"
          icon={<Users size={16} />}
          onClick={() => router.push("/projects")}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Spend overview */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Capital Spend — Planned vs Actual"
              description="Last 6 months across all active projects"
              action={
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#1E3A8A]" />
                    <span className="text-[#6B7280]">Planned</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    <span className="text-[#6B7280]">Actual</span>
                  </div>
                  <select className="text-xs border border-[#E5E7EB] rounded px-2 h-7 bg-white">
                    <option>6 months</option>
                    <option>12 months</option>
                    <option>YTD</option>
                  </select>
                </div>
              }
            />
            <CardBody className="pt-2">
              <div style={{ width: "100%", height: 240 }}>
                <ResponsiveContainer>
                  <AreaChart data={dashboardSpend} margin={{ top: 10, right: 5, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gPlanned" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1E3A8A" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#1E3A8A" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gActual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#E5E7EB" vertical={false} />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#6B7280" }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#6B7280" }}
                      tickFormatter={(v) => `$${v}M`}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "#fff",
                        border: "1px solid #E5E7EB",
                        borderRadius: 6,
                        fontSize: 12,
                      }}
                      formatter={(v) => `$${v}M`}
                    />
                    <Area
                      type="monotone"
                      dataKey="planned"
                      stroke="#1E3A8A"
                      strokeWidth={2}
                      fill="url(#gPlanned)"
                    />
                    <Area
                      type="monotone"
                      dataKey="actual"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      fill="url(#gActual)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* AI Insights panel */}
        <div>
          <Card className="h-full">
            <CardHeader
              title={
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-[#F59E0B]" />
                  <span>AI Insights</span>
                </div>
              }
              description="Generated 14 min ago"
              action={
                <button
                  onClick={() => router.push("/assistant")}
                  className="text-xs text-[#1E3A8A] hover:underline font-medium"
                >
                  View all
                </button>
              }
            />
            <div className="divide-y divide-[#E5E7EB]">
              {aiInsights.slice(0, 3).map((insight) => (
                <div
                  key={insight.id}
                  onClick={() => router.push("/assistant")}
                  className="p-4 hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start gap-2 mb-1.5">
                    <Badge
                      variant={
                        insight.category === "risk"
                          ? "danger"
                          : insight.category === "opportunity"
                          ? "success"
                          : "primary"
                      }
                    >
                      {insight.category}
                    </Badge>
                    <span className="text-[10px] text-[#6B7280] num ml-auto">
                      {insight.confidence}% conf
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#111827] leading-snug">
                    {insight.title}
                  </h4>
                  <p className="text-xs text-[#6B7280] mt-1 line-clamp-2">
                    {insight.description}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#1E3A8A] num">
                    <Zap size={11} />
                    {insight.impact}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Active Projects */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Active Projects"
              description="Click any project to view details"
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  rightIcon={<ChevronRight size={14} />}
                  onClick={() => router.push("/projects")}
                >
                  View all
                </Button>
              }
            />
            <div className="divide-y divide-[#E5E7EB]">
              {projects
                .filter((p) => p.status === "in_progress")
                .slice(0, 4)
                .map((p) => {
                  const meta = statusMeta[p.status];
                  return (
                    <div
                      key={p.id}
                      onClick={() => router.push(`/projects/${p.id}`)}
                      className="p-4 hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] text-[#6B7280] num font-medium">
                              {p.code}
                            </span>
                            <Badge variant="primary" className="!py-0">
                              {meta.label}
                            </Badge>
                          </div>
                          <h4 className="text-sm font-semibold text-[#111827] truncate">
                            {p.name}
                          </h4>
                          <p className="text-xs text-[#6B7280] truncate">
                            {p.client} · {p.location}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-sm font-semibold text-[#111827] num">
                            {formatCurrency(p.contractValue, true)}
                          </div>
                          <div className="text-[10px] text-[#6B7280] num">
                            of budget
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <ProgressBar
                          value={p.completion}
                          color="#1E3A8A"
                          className="flex-1"
                          size="sm"
                        />
                        <span className="text-xs font-semibold text-[#111827] num w-9 text-right">
                          {p.completion}%
                        </span>
                        <Avatar name={p.manager} size={24} />
                      </div>
                    </div>
                  );
                })}
            </div>
          </Card>
        </div>

        {/* Pending Approvals */}
        <div>
          <Card>
            <CardHeader
              title="Pending Approvals"
              description={`${pendingApprovals} items need your review`}
            />
            <div className="divide-y divide-[#E5E7EB]">
              {purchaseOrders
                .filter((p) => p.status === "pending_approval")
                .slice(0, 4)
                .map((po) => {
                  const project = projects.find((p) => p.id === po.projectId);
                  const meta = poStatusMeta[po.status];
                  return (
                    <div
                      key={po.id}
                      onClick={() => router.push("/procurement")}
                      className="p-4 hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="min-w-0">
                          <div className="text-[10px] text-[#6B7280] num font-medium mb-0.5">
                            {po.code}
                          </div>
                          <div className="text-sm font-medium text-[#111827] truncate">
                            {project?.name}
                          </div>
                        </div>
                        <Badge variant="warning" className="shrink-0">
                          {meta.label}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#6B7280] num">
                          {formatCurrency(po.total, true)}
                        </span>
                        <span className="text-[#6B7280] num">
                          ETA {po.expectedDelivery}
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Workforce */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Workforce Allocation"
              description="Workers across active projects"
            />
            <CardBody className="pt-2">
              <div style={{ width: "100%", height: 220 }}>
                <ResponsiveContainer>
                  <BarChart
                    data={workforceAllocation}
                    margin={{ top: 10, right: 5, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid stroke="#E5E7EB" vertical={false} />
                    <XAxis
                      dataKey="project"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: "#6B7280" }}
                      interval={0}
                      angle={-12}
                      textAnchor="end"
                      height={50}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#6B7280" }}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "#fff",
                        border: "1px solid #E5E7EB",
                        borderRadius: 6,
                        fontSize: 12,
                      }}
                      cursor={{ fill: "#F1F5F9" }}
                    />
                    <Bar dataKey="workers" fill="#1E3A8A" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Activity */}
        <div>
          <Card>
            <CardHeader
              title={
                <div className="flex items-center gap-2">
                  <ActivityIcon size={14} className="text-[#6B7280]" />
                  <span>Recent Activity</span>
                </div>
              }
            />
            <div className="divide-y divide-[#E5E7EB]">
              {activities.slice(0, 5).map((a) => {
                const Icon =
                  a.type === "po"
                    ? ShoppingCart
                    : a.type === "boq"
                    ? FileSpreadsheet
                    : a.type === "milestone"
                    ? CheckCircle2
                    : a.type === "alert"
                    ? AlertTriangle
                    : a.type === "delivery"
                    ? Truck
                    : Clock;
                const color =
                  a.type === "alert"
                    ? "bg-[#FEF2F2] text-[#DC2626]"
                    : a.type === "milestone"
                    ? "bg-[#F0FDF4] text-[#22C55E]"
                    : a.type === "approval"
                    ? "bg-[#EEF2FF] text-[#1E3A8A]"
                    : "bg-slate-100 text-[#6B7280]";
                return (
                  <div key={a.id} className="p-3.5">
                    <div className="flex items-start gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${color}`}
                      >
                        <Icon size={13} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-[#111827] leading-snug">
                          {a.title}
                        </p>
                        <p className="text-[11px] text-[#6B7280] leading-snug mt-0.5 line-clamp-1">
                          {a.description}
                        </p>
                        <p className="text-[10px] text-[#9CA3AF] mt-1">
                          {a.actor} · {a.timestamp}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-6">
        <Card>
          <CardHeader title="Quick Actions" description="Common operations" />
          <CardBody>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                {
                  label: "New Project",
                  icon: Plus,
                  href: "/projects",
                },
                {
                  label: "Import BOQ",
                  icon: FileSpreadsheet,
                  href: "/boq",
                },
                {
                  label: "Create PO",
                  icon: ShoppingCart,
                  href: "/procurement",
                },
                {
                  label: "Ask AI",
                  icon: Sparkles,
                  href: "/assistant",
                },
              ].map((q) => {
                const Icon = q.icon;
                return (
                  <button
                    key={q.label}
                    onClick={() => router.push(q.href)}
                    className="flex items-center gap-3 p-3 border border-[#E5E7EB] rounded-md hover:border-[#C7D2FE] hover:bg-[#F8FAFC] transition-all group"
                  >
                    <div className="w-8 h-8 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center group-hover:bg-[#1E3A8A] group-hover:text-white transition-colors">
                      <Icon size={14} />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-medium text-[#111827]">
                        {q.label}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="text-[#9CA3AF] ml-auto group-hover:text-[#1E3A8A] transition-colors"
                    />
                  </button>
                );
              })}
            </div>
          </CardBody>
        </Card>
      </div>
    </Shell>
  );
}
