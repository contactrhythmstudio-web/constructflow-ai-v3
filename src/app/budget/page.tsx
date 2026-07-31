"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Calendar,
  AlertTriangle,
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
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import {
  projects,
  costBreakdown,
  cashflow,
  formatCurrency,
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
  PieChart,
  Pie,
  Cell,
  Line,
  LineChart,
  Legend,
  ComposedChart,
} from "recharts";

export default function BudgetPage() {
  const router = useRouter();
  const [tab, setTab] = useState("overview");
  const [scope, setScope] = useState("all");

  const projectsInScope =
    scope === "all" ? projects : projects.filter((p) => p.id === Number(scope));

  const totalBudget = projectsInScope.reduce((s, p) => s + p.contractValue, 0);
  const totalSpent = projectsInScope.reduce((s, p) => s + p.spent, 0);
  const remaining = totalBudget - totalSpent;
  const margin = ((totalBudget - totalSpent) / totalBudget) * 100;
  const forecast = totalSpent * 1.18; // 18% projected additional

  return (
    <Shell
      pageTitle="Budget & Cash Flow"
      breadcrumbs={[{ label: "Workspace" }, { label: "Budget" }]}
    >
      {/* Scope selector */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg p-4 mb-6 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Select
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className="w-64"
          >
            <option value="all">All Projects (Portfolio)</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
          <Select className="w-32" defaultValue="ytd">
            <option value="ytd">YTD</option>
            <option value="q1">Q1 2025</option>
            <option value="q2">Q2 2025</option>
            <option value="12m">Last 12 months</option>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            leftIcon={<Sparkles size={14} />}
            onClick={() => router.push("/assistant")}
          >
            AI Forecast
          </Button>
          <Button variant="secondary" size="md" leftIcon={<Download size={14} />}>
            Export
          </Button>
        </div>
      </div>

      {/* Top metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-5">
          <div className="flex items-start justify-between mb-2">
            <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider">
              Total Budget
            </div>
            <div className="w-7 h-7 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center">
              <DollarSign size={14} />
            </div>
          </div>
          <div className="text-2xl font-semibold num text-[#111827]">
            {formatCurrency(totalBudget, true)}
          </div>
          <div className="text-[11px] text-[#6B7280] mt-2 num">
            Across {projectsInScope.length} project
            {projectsInScope.length !== 1 ? "s" : ""}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-5">
          <div className="flex items-start justify-between mb-2">
            <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider">
              Spent to Date
            </div>
            <div className="w-7 h-7 rounded-md bg-[#FFFBEB] text-[#F59E0B] flex items-center justify-center">
              <ArrowUp size={14} />
            </div>
          </div>
          <div className="text-2xl font-semibold num text-[#111827]">
            {formatCurrency(totalSpent, true)}
          </div>
          <div className="text-[11px] mt-2 num text-[#F59E0B]">
            {((totalSpent / totalBudget) * 100).toFixed(1)}% of budget
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-5">
          <div className="flex items-start justify-between mb-2">
            <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider">
              Forecast at Completion
            </div>
            <div className="w-7 h-7 rounded-md bg-[#F0FDF4] text-[#22C55E] flex items-center justify-center">
              <Sparkles size={14} />
            </div>
          </div>
          <div className="text-2xl font-semibold num text-[#111827]">
            {formatCurrency(forecast, true)}
          </div>
          <div className="text-[11px] text-[#6B7280] mt-2 num">
            AI projected ·{" "}
            {forecast > totalBudget ? (
              <span className="text-[#DC2626] font-medium">
                +{(((forecast - totalBudget) / totalBudget) * 100).toFixed(1)}%
                over
              </span>
            ) : (
              <span className="text-[#22C55E] font-medium">
                {(((totalBudget - forecast) / totalBudget) * 100).toFixed(1)}%
                under
              </span>
            )}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-5">
          <div className="flex items-start justify-between mb-2">
            <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider">
              Remaining Margin
            </div>
            <div className="w-7 h-7 rounded-md bg-slate-100 text-[#6B7280] flex items-center justify-center">
              <TrendingUp size={14} />
            </div>
          </div>
          <div className="text-2xl font-semibold num text-[#22C55E]">
            {margin.toFixed(1)}%
          </div>
          <div className="text-[11px] text-[#6B7280] mt-2 num">
            {formatCurrency(remaining, true)} remaining
          </div>
        </div>
      </div>

      <Card>
        <div className="px-5 pt-4">
          <Tabs
            tabs={[
              { value: "overview", label: "Overview" },
              { value: "variance", label: "Variance Analysis" },
              { value: "cashflow", label: "Cash Flow" },
              { value: "breakdown", label: "Cost Breakdown" },
            ]}
            value={tab}
            onChange={setTab}
          />
        </div>

        {tab === "overview" && (
          <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-[#111827] mb-3">
                Planned vs Actual Spend
              </h3>
              <div style={{ width: "100%", height: 280 }}>
                <ResponsiveContainer>
                  <ComposedChart
                    data={[
                      { m: "Aug", planned: 8, actual: 7, forecast: 0 },
                      { m: "Sep", planned: 16, actual: 14, forecast: 0 },
                      { m: "Oct", planned: 26, actual: 24, forecast: 0 },
                      { m: "Nov", planned: 38, actual: 42, forecast: 0 },
                      { m: "Dec", planned: 52, actual: 58, forecast: 0 },
                      { m: "Jan", planned: 68, actual: 72, forecast: 0 },
                      { m: "Feb", planned: 86, actual: 0, forecast: 88 },
                      { m: "Mar", planned: 100, actual: 0, forecast: 102 },
                    ]}
                    margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid stroke="#E5E7EB" vertical={false} />
                    <XAxis
                      dataKey="m"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#6B7280" }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#6B7280" }}
                      tickFormatter={(v) => `${v}M`}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "#fff",
                        border: "1px solid #E5E7EB",
                        borderRadius: 6,
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="planned" fill="#E5E7EB" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="actual" fill="#1E3A8A" radius={[3, 3, 0, 0]} />
                    <Line
                      type="monotone"
                      dataKey="forecast"
                      stroke="#F59E0B"
                      strokeWidth={2.5}
                      strokeDasharray="5 3"
                      dot={{ fill: "#F59E0B", r: 3 }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#111827] mb-3">
                Cost Breakdown
              </h3>
              <div style={{ width: "100%", height: 280 }}>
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
                      label={({ name, value }) => `${name} ${value}%`}
                      labelLine={false}
                    >
                      {costBreakdown.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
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
            </div>
          </div>
        )}

        {tab === "variance" && (
          <div className="p-5">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-slate-50/50">
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Project
                    </th>
                    <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Planned
                    </th>
                    <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Actual
                    </th>
                    <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Variance
                    </th>
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6B7280] uppercase w-48">
                      Burn Rate
                    </th>
                    <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {projects.slice(0, 6).map((p) => {
                    const planned = p.contractValue * (p.completion / 100);
                    const variance = p.spent - planned;
                    const variancePct = (variance / planned) * 100;
                    return (
                      <tr
                        key={p.id}
                        className="border-b border-[#E5E7EB] hover:bg-slate-50"
                      >
                        <td className="px-4 py-3 font-medium text-[#111827]">
                          {p.name}
                        </td>
                        <td className="px-4 py-3 text-right num text-[#111827]">
                          {formatCurrency(planned, true)}
                        </td>
                        <td className="px-4 py-3 text-right num text-[#111827]">
                          {formatCurrency(p.spent, true)}
                        </td>
                        <td
                          className={`px-4 py-3 text-right num font-semibold ${
                            variance > 0 ? "text-[#DC2626]" : "text-[#22C55E]"
                          }`}
                        >
                          {variance > 0 ? "+" : ""}
                          {formatCurrency(variance, true)} (
                          {variancePct > 0 ? "+" : ""}
                          {variancePct.toFixed(1)}%)
                        </td>
                        <td className="px-4 py-3 w-48">
                          <ProgressBar
                            value={p.completion}
                            color={
                              variance > 0 ? "#F59E0B" : "#1E3A8A"
                            }
                            size="sm"
                          />
                        </td>
                        <td className="px-4 py-3">
                          {variance > 0 ? (
                            <Badge variant="warning">Over Budget</Badge>
                          ) : (
                            <Badge variant="success">On Track</Badge>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "cashflow" && (
          <div className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-[#111827]">
                Weekly Cash Flow — Next 12 Weeks
              </h3>
              <Badge variant="warning">
                <AlertTriangle size={11} /> Dip predicted in Week 11
              </Badge>
            </div>
            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <BarChart data={cashflow} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#E5E7EB" vertical={false} />
                  <XAxis
                    dataKey="week"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: "#6B7280" }}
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
                    formatter={(v: any) => `$${v}M`}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                    iconType="circle"
                  />
                  <Bar dataKey="inflow" fill="#22C55E" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="outflow" fill="#F59E0B" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Total Inflow
                </div>
                <div className="text-base font-semibold num text-[#22C55E]">
                  {formatCurrency(
                    cashflow.reduce((s, c) => s + c.inflow, 0),
                    true
                  )}
                </div>
              </div>
              <div className="border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Total Outflow
                </div>
                <div className="text-base font-semibold num text-[#F59E0B]">
                  {formatCurrency(
                    cashflow.reduce((s, c) => s + c.outflow, 0),
                    true
                  )}
                </div>
              </div>
              <div className="border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Net Position
                </div>
                <div className="text-base font-semibold num text-[#111827]">
                  {formatCurrency(
                    cashflow.reduce((s, c) => s + (c.inflow - c.outflow), 0),
                    true
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "breakdown" && (
          <div className="p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {costBreakdown.map((c) => (
                <div
                  key={c.name}
                  className="border border-[#E5E7EB] rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-sm"
                        style={{ background: c.color }}
                      />
                      <h4 className="text-sm font-semibold text-[#111827]">
                        {c.name}
                      </h4>
                    </div>
                    <span className="text-base font-semibold num text-[#111827]">
                      {c.value}%
                    </span>
                  </div>
                  <div className="text-[11px] text-[#6B7280] mb-1.5">
                    {formatCurrency((totalSpent * c.value) / 100, true)} of{" "}
                    {formatCurrency(totalSpent, true)}
                  </div>
                  <ProgressBar
                    value={c.value * 2}
                    color={c.color}
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </Shell>
  );
}
