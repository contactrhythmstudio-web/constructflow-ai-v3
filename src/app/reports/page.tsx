"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Download,
  Calendar,
  FileText,
  Sparkles,
  Plus,
  Filter,
  TrendingUp,
  DollarSign,
  Users,
  Package,
  Building2,
  ChevronRight,
  Eye,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Badge,
  Tabs,
  Select,
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import {
  projects,
  projectHealth,
  costBreakdown,
  formatCurrency,
  monthlySpend,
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
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar,
} from "recharts";
import { useToasts } from "@/lib/use-toasts";

const reportTemplates = [
  {
    id: 1,
    title: "Project Health Summary",
    description: "Overall status, budget, and schedule across all active projects",
    icon: Building2,
    color: "#1E3A8A",
    last: "2 hours ago",
  },
  {
    id: 2,
    title: "Material Cost Analysis",
    description: "Breakdown of material spending by category and supplier",
    icon: Package,
    color: "#F59E0B",
    last: "Yesterday",
  },
  {
    id: 3,
    title: "Labor Productivity Report",
    description: "Worker hours, productivity index, and cost per unit",
    icon: Users,
    color: "#22C55E",
    last: "3 days ago",
  },
  {
    id: 4,
    title: "Equipment Utilization",
    description: "Fleet usage, idle time, and maintenance cost analysis",
    icon: BarChart3,
    color: "#3B5BDB",
    last: "1 week ago",
  },
  {
    id: 5,
    title: "Cash Flow Forecast",
    description: "12-week rolling forecast with AI-predicted variances",
    icon: DollarSign,
    color: "#7C3AED",
    last: "2 days ago",
  },
  {
    id: 6,
    title: "Procurement KPIs",
    description: "PO cycle time, supplier performance, and savings tracker",
    icon: FileText,
    color: "#0EA5E9",
    last: "4 days ago",
  },
];

export default function ReportsPage() {
  const router = useRouter();
  const { push } = useToasts();
  const [period, setPeriod] = useState("6m");

  return (
    <Shell
      pageTitle="Reports & Analytics"
      breadcrumbs={[{ label: "Workspace" }, { label: "Reports" }]}
    >
      {/* Top controls */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg p-4 mb-6 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Select className="w-40" defaultValue="all">
            <option value="all">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
          <Select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="w-36"
          >
            <option value="1m">Last Month</option>
            <option value="3m">Last 3 Months</option>
            <option value="6m">Last 6 Months</option>
            <option value="ytd">Year to Date</option>
            <option value="12m">Last 12 Months</option>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            leftIcon={<Sparkles size={14} />}
            onClick={() => router.push("/assistant")}
          >
            AI Insights
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<Download size={14} />}
            onClick={() => push("Report exported as PDF", "Downloaded to your device", "success")}
          >
            Export PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Cost Trend Analysis"
              description="Materials, labor, and equipment costs over time"
              action={
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#1E3A8A]" />
                    Materials
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    Labor
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                    Equipment
                  </div>
                </div>
              }
            />
            <CardBody className="pt-2">
              <div style={{ width: "100%", height: 280 }}>
                <ResponsiveContainer>
                  <AreaChart
                    data={[
                      { m: "Aug", materials: 4.2, labor: 2.1, equipment: 1.5 },
                      { m: "Sep", materials: 5.6, labor: 2.4, equipment: 1.7 },
                      { m: "Oct", materials: 6.4, labor: 2.8, equipment: 1.8 },
                      { m: "Nov", materials: 7.2, labor: 3.2, equipment: 2.0 },
                      { m: "Dec", materials: 8.1, labor: 3.4, equipment: 2.3 },
                      { m: "Jan", materials: 9.4, labor: 3.8, equipment: 2.6 },
                    ]}
                    margin={{ top: 10, right: 5, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="gMat" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1E3A8A" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#1E3A8A" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gLab" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gEq" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22C55E" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#E5E7EB" vertical={false} />
                    <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6B7280" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6B7280" }} tickFormatter={(v) => `$${v}M`} />
                    <Tooltip
                      contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 6, fontSize: 12 }}
                      formatter={(v: any) => `$${v}M`}
                    />
                    <Area type="monotone" dataKey="materials" stackId="1" stroke="#1E3A8A" strokeWidth={2} fill="url(#gMat)" />
                    <Area type="monotone" dataKey="labor" stackId="1" stroke="#F59E0B" strokeWidth={2} fill="url(#gLab)" />
                    <Area type="monotone" dataKey="equipment" stackId="1" stroke="#22C55E" strokeWidth={2} fill="url(#gEq)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardBody>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader
              title={
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-[#F59E0B]" />
                  <span>AI Executive Summary</span>
                </div>
              }
              description="Auto-generated"
            />
            <CardBody className="text-sm text-[#374151] space-y-3">
              <p>
                Portfolio is <strong>on schedule</strong> but{" "}
                <strong>1.4% over budget</strong>, driven primarily by steel
                material costs rising 7% in Q4.
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] mt-1.5 shrink-0" />
                  <span className="text-xs">
                    Riyadh Metro Phase 4 remains the strongest performer with
                    86% health score.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 shrink-0" />
                  <span className="text-xs">
                    Solaris Data Center requires immediate intervention — 23%
                    delay probability.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A8A] mt-1.5 shrink-0" />
                  <span className="text-xs">
                    Bulk procurement opportunity worth <strong>$284K</strong>{" "}
                    identified across 3 projects.
                  </span>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                leftIcon={<Sparkles size={12} />}
                onClick={() => router.push("/assistant")}
              >
                Get full report
              </Button>
            </CardBody>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardHeader title="Project Health Scores" description="AI-computed health metric" />
          <CardBody className="pt-2">
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <BarChart
                  data={projectHealth}
                  layout="vertical"
                  margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
                >
                  <CartesianGrid stroke="#E5E7EB" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: "#6B7280" }}
                  />
                  <YAxis
                    type="category"
                    dataKey="project"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: "#6B7280" }}
                    width={130}
                  />
                  <Tooltip
                    contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 6, fontSize: 12 }}
                  />
                  <Bar dataKey="health" radius={[0, 4, 4, 0]}>
                    {projectHealth.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={
                          entry.health > 80
                            ? "#22C55E"
                            : entry.health > 60
                            ? "#1E3A8A"
                            : entry.health > 50
                            ? "#F59E0B"
                            : "#DC2626"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Cost Distribution"
            description="By category — last 6 months"
          />
          <CardBody>
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={costBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, value }) => `${value}%`}
                    labelLine={false}
                  >
                    {costBreakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 6, fontSize: 12 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {costBreakdown.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center gap-2 text-xs"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: c.color }}
                  />
                  <span className="text-[#374151] flex-1">{c.name}</span>
                  <span className="num font-semibold text-[#111827]">
                    {c.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Report Templates"
          description="Pre-built reports for common analytics"
          action={
            <Button variant="primary" size="md" leftIcon={<Plus size={14} />}>
              Custom Report
            </Button>
          }
        />
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {reportTemplates.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.id}
                className="border border-[#E5E7EB] rounded-lg p-4 hover:border-[#C7D2FE] hover:shadow-[0_2px_8px_rgba(30,58,138,0.06)] transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-9 h-9 rounded-md flex items-center justify-center text-white"
                    style={{ background: r.color }}
                  >
                    <Icon size={15} />
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-[#9CA3AF] group-hover:text-[#1E3A8A] group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <h4 className="text-sm font-semibold text-[#111827] mb-1">
                  {r.title}
                </h4>
                <p className="text-xs text-[#6B7280] mb-3 line-clamp-2">
                  {r.description}
                </p>
                <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
                  <span>Updated {r.last}</span>
                  <div className="flex items-center gap-1">
                    <button className="text-[#1E3A8A] hover:underline font-medium">
                      View
                    </button>
                    <span className="text-[#D1D5DB]">·</span>
                    <button className="text-[#1E3A8A] hover:underline font-medium">
                      Run
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </Shell>
  );
}
