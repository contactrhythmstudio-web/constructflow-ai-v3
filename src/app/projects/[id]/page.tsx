"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Users,
  Building2,
  DollarSign,
  FileText,
  Edit,
  Share2,
  MoreHorizontal,
  Sparkles,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Download,
  Plus,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Badge,
  ProgressBar,
  Avatar,
  Tabs,
  StatCard,
  Dropdown,
  DropdownItem,
  DropdownSeparator,
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import {
  projects,
  statusMeta,
  formatCurrency,
  formatNumber,
  boqItems,
  purchaseOrders,
  poStatusMeta,
  equipment,
  suppliers,
} from "@/lib/data";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function ProjectDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const project = projects.find((p) => p.id === id) || projects[0];
  const meta = statusMeta[project.status];

  const [tab, setTab] = useState("overview");

  const projectBOQ = boqItems.filter((b) => b.projectId === project.id);
  const projectPOs = purchaseOrders.filter((po) => po.projectId === project.id);
  const projectEquipment = equipment.filter((e) => e.projectId === project.id);

  const boqTotal = projectBOQ.reduce((s, b) => s + b.quantity * b.unitPrice, 0);
  const variance = ((project.spent - project.contractValue * (project.completion / 100)) /
    (project.contractValue * (project.completion / 100))) * 100;

  return (
    <Shell
      breadcrumbs={[
        { label: "Workspace" },
        { label: "Projects", onClick: () => router.push("/projects") },
        { label: project.code },
      ]}
    >
      {/* Header card */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg p-6 mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="min-w-0">
            <button
              onClick={() => router.push("/projects")}
              className="inline-flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#1E3A8A] mb-3 transition-colors"
            >
              <ArrowLeft size={12} /> Back to Projects
            </button>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <span className="text-xs num font-medium text-[#6B7280]">
                {project.code}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium ${meta.bg} ${meta.text}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                {meta.label}
              </span>
              <Badge variant="neutral">{project.category}</Badge>
            </div>
            <h1 className="text-2xl font-semibold text-[#111827] tracking-tight mb-2">
              {project.name}
            </h1>
            <p className="text-sm text-[#6B7280] max-w-2xl">
              {project.description}
            </p>
            <div className="flex items-center gap-5 mt-4 text-xs text-[#6B7280] flex-wrap">
              <div className="flex items-center gap-1.5">
                <MapPin size={13} className="text-[#9CA3AF]" />
                {project.location}
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={13} className="text-[#9CA3AF]" />
                {project.startDate} → {project.endDate}
              </div>
              <div className="flex items-center gap-1.5">
                <Users size={13} className="text-[#9CA3AF]" />
                {project.workers.toLocaleString()} workers
              </div>
              <div className="flex items-center gap-1.5">
                <Avatar name={project.manager} size={20} />
                {project.manager}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="secondary"
              size="md"
              leftIcon={<Share2 size={14} />}
            >
              Share
            </Button>
            <Button
              variant="secondary"
              size="md"
              leftIcon={<Edit size={14} />}
            >
              Edit
            </Button>
            <Dropdown
              trigger={
                <button className="w-9 h-9 rounded-md border border-[#E5E7EB] hover:bg-slate-50 flex items-center justify-center text-[#6B7280]">
                  <MoreHorizontal size={15} />
                </button>
              }
            >
              <DropdownItem icon={<Download size={13} />}>
                Export report
              </DropdownItem>
              <DropdownItem icon={<Plus size={13} />}>
                Duplicate project
              </DropdownItem>
              <DropdownSeparator />
              <DropdownItem danger>Archive project</DropdownItem>
            </Dropdown>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[#E5E7EB]">
          <div>
            <div className="text-[11px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
              Contract Value
            </div>
            <div className="text-lg font-semibold num text-[#111827]">
              {formatCurrency(project.contractValue, true)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
              Spent to Date
            </div>
            <div className="text-lg font-semibold num text-[#111827]">
              {formatCurrency(project.spent, true)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
              Completion
            </div>
            <div className="text-lg font-semibold num text-[#111827]">
              {project.completion}%
            </div>
            <ProgressBar
              value={project.completion}
              color="#1E3A8A"
              size="sm"
              className="mt-1.5 w-32"
            />
          </div>
          <div>
            <div className="text-[11px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
              Cost Variance
            </div>
            <div
              className={`text-lg font-semibold num flex items-center gap-1.5 ${
                variance > 0 ? "text-[#DC2626]" : "text-[#22C55E]"
              }`}
            >
              {variance > 0 ? (
                <TrendingUp size={16} />
              ) : (
                <TrendingDown size={16} />
              )}
              {Math.abs(variance).toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={[
          { value: "overview", label: "Overview" },
          { value: "boq", label: "BOQ", count: projectBOQ.length },
          { value: "procurement", label: "Procurement", count: projectPOs.length },
          { value: "equipment", label: "Equipment", count: projectEquipment.length },
          { value: "team", label: "Team" },
          { value: "documents", label: "Documents" },
        ]}
        value={tab}
        onChange={setTab}
        className="mb-6"
      />

      {tab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader
                title="Budget Burn Rate"
                description="Cumulative spend over project lifetime"
              />
              <CardBody className="pt-2">
                <div style={{ width: "100%", height: 220 }}>
                  <ResponsiveContainer>
                    <AreaChart
                      data={[
                        { m: "M1", planned: 8, actual: 7 },
                        { m: "M2", planned: 16, actual: 14 },
                        { m: "M3", planned: 26, actual: 24 },
                        { m: "M4", planned: 38, actual: 42 },
                        { m: "M5", planned: 52, actual: 58 },
                        { m: "M6", planned: 68, actual: 72 },
                        { m: "M7", planned: 86, actual: 92 },
                        { m: "M8", planned: 100, actual: 0 },
                      ]}
                      margin={{ top: 10, right: 5, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="gBurn" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#1E3A8A" stopOpacity={0.2} />
                          <stop offset="100%" stopColor="#1E3A8A" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="#E5E7EB" vertical={false} />
                      <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6B7280" }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6B7280" }} tickFormatter={(v) => `${v}%`} />
                      <Tooltip
                        contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 6, fontSize: 12 }}
                        formatter={(v) => `${v}%`}
                      />
                      <Area
                        type="monotone"
                        dataKey="planned"
                        stroke="#9CA3AF"
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        fill="transparent"
                      />
                      <Area
                        type="monotone"
                        dataKey="actual"
                        stroke="#1E3A8A"
                        strokeWidth={2.5}
                        fill="url(#gBurn)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader title="Recent Milestones" />
              <div className="divide-y divide-[#E5E7EB]">
                {[
                  { m: "Foundation complete", d: "Dec 18, 2024", done: true },
                  { m: "Steel structure 60%", d: "Jan 12, 2025", done: true },
                  { m: "MEP rough-in started", d: "Jan 28, 2025", done: false },
                  { m: "Facade installation", d: "Mar 15, 2025", done: false },
                  { m: "Topping out ceremony", d: "May 02, 2025", done: false },
                ].map((m, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors"
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        m.done
                          ? "bg-[#F0FDF4] text-[#22C55E]"
                          : "bg-slate-100 text-[#6B7280]"
                      }`}
                    >
                      <CheckCircle2 size={13} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-[#111827]">
                        {m.m}
                      </div>
                      <div className="text-[11px] text-[#6B7280] num">{m.d}</div>
                    </div>
                    {m.done ? (
                      <Badge variant="success">Complete</Badge>
                    ) : (
                      <Badge variant="neutral">Upcoming</Badge>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader
                title={
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-[#F59E0B]" />
                    <span>AI Project Brief</span>
                  </div>
                }
                description="Generated 2 hours ago"
              />
              <CardBody className="text-sm text-[#374151] space-y-3">
                <p>
                  This project is currently <strong>3% ahead of schedule</strong> but
                  trending <strong>2.4% over budget</strong> in the MEP category.
                </p>
                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-md p-3 text-xs text-[#92400E]">
                  <div className="font-semibold mb-1 flex items-center gap-1.5">
                    <AlertTriangle size={12} /> Risk
                  </div>
                  HVAC chiller delivery from Carrier Middle East is 4 days behind
                  schedule, potentially affecting 12 downstream tasks.
                </div>
                <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-md p-3 text-xs text-[#166534]">
                  <div className="font-semibold mb-1 flex items-center gap-1.5">
                    <CheckCircle2 size={12} /> Recommendation
                  </div>
                  Approve alternate supplier quote from Daikin (+$24K) to maintain
                  critical path timeline.
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  onClick={() => router.push("/assistant")}
                >
                  Ask AI about this project
                </Button>
              </CardBody>
            </Card>

            <Card>
              <CardHeader title="Project Team" />
              <div className="divide-y divide-[#E5E7EB]">
                {[
                  { name: project.manager, role: "Project Manager" },
                  { name: "Layla Hassan", role: "Quantity Surveyor" },
                  { name: "James Whitaker", role: "Site Engineer" },
                  { name: "Priya Iyer", role: "Procurement Lead" },
                ].map((m) => (
                  <div key={m.name} className="flex items-center gap-2.5 px-5 py-3">
                    <Avatar name={m.name} size={32} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[#111827] truncate">
                        {m.name}
                      </div>
                      <div className="text-[11px] text-[#6B7280]">{m.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === "boq" && (
        <Card>
          <CardHeader
            title="Bill of Quantities"
            description={`${projectBOQ.length} line items · ${formatCurrency(boqTotal, true)} total`}
            action={
              <Button
                variant="primary"
                size="md"
                leftIcon={<Plus size={14} />}
                onClick={() => router.push("/boq")}
              >
                Add Item
              </Button>
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-slate-50/50">
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Item
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Category
                  </th>
                  <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Qty
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Unit
                  </th>
                  <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Unit Price
                  </th>
                  <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Total
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Supplier
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {projectBOQ.map((b) => (
                  <tr
                    key={b.id}
                    className="border-b border-[#E5E7EB] hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-5 py-3 font-medium text-[#111827]">
                      {b.item}
                    </td>
                    <td className="px-5 py-3 text-[#6B7280]">{b.category}</td>
                    <td className="px-5 py-3 text-right num text-[#111827]">
                      {formatNumber(b.quantity)}
                    </td>
                    <td className="px-5 py-3 text-[#6B7280]">{b.unit}</td>
                    <td className="px-5 py-3 text-right num text-[#111827]">
                      ${b.unitPrice}
                    </td>
                    <td className="px-5 py-3 text-right num font-medium text-[#111827]">
                      {formatCurrency(b.quantity * b.unitPrice, true)}
                    </td>
                    <td className="px-5 py-3 text-[#374151]">{b.supplier}</td>
                    <td className="px-5 py-3">
                      {b.approved ? (
                        <Badge variant="success">Approved</Badge>
                      ) : (
                        <Badge variant="warning">Pending</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "procurement" && (
        <Card>
          <CardHeader
            title="Purchase Orders"
            description={`${projectPOs.length} orders linked to this project`}
            action={
              <Button
                variant="primary"
                size="md"
                leftIcon={<Plus size={14} />}
                onClick={() => router.push("/procurement")}
              >
                Create PO
              </Button>
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-slate-50/50">
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    PO Code
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Supplier
                  </th>
                  <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Total
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Status
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Created
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Expected
                  </th>
                </tr>
              </thead>
              <tbody>
                {projectPOs.map((po) => {
                  const supplier = suppliers.find((s) => s.id === po.supplierId);
                  const m = poStatusMeta[po.status];
                  return (
                    <tr
                      key={po.id}
                      onClick={() => router.push("/procurement")}
                      className="border-b border-[#E5E7EB] hover:bg-slate-50 cursor-pointer"
                    >
                      <td className="px-5 py-3 num font-medium text-[#111827]">
                        {po.code}
                      </td>
                      <td className="px-5 py-3 text-[#374151]">
                        {supplier?.name}
                      </td>
                      <td className="px-5 py-3 text-right num font-medium text-[#111827]">
                        {formatCurrency(po.total, true)}
                      </td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium ${m.bg} ${m.text}`}>
                          {m.label}
                        </span>
                      </td>
                      <td className="px-5 py-3 num text-[#6B7280]">{po.createdAt}</td>
                      <td className="px-5 py-3 num text-[#6B7280]">{po.expectedDelivery}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "equipment" && (
        <Card>
          <CardHeader
            title="Equipment on Site"
            description={`${projectEquipment.length} machines assigned`}
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-slate-50/50">
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Code
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Machine
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Operator
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Status
                  </th>
                  <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                    Availability
                  </th>
                </tr>
              </thead>
              <tbody>
                {projectEquipment.map((e) => (
                  <tr
                    key={e.id}
                    onClick={() => router.push("/equipment")}
                    className="border-b border-[#E5E7EB] hover:bg-slate-50 cursor-pointer"
                  >
                    <td className="px-5 py-3 num font-medium text-[#111827]">
                      {e.code}
                    </td>
                    <td className="px-5 py-3 text-[#111827]">{e.name}</td>
                    <td className="px-5 py-3 text-[#374151]">{e.operator}</td>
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
                    <td className="px-5 py-3 w-40">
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "team" && (
        <Card>
          <CardHeader title="Team Members" description="People working on this project" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-5">
            {[
              { name: project.manager, role: "Project Manager", email: "k.mansoori@cf-ai.com" },
              { name: "Layla Hassan", role: "Quantity Surveyor", email: "l.hassan@cf-ai.com" },
              { name: "James Whitaker", role: "Site Engineer", email: "j.whitaker@cf-ai.com" },
              { name: "Priya Iyer", role: "Procurement Lead", email: "p.iyer@cf-ai.com" },
              { name: "Diego Martinez", role: "Safety Officer", email: "d.martinez@cf-ai.com" },
              { name: "Anna Petrova", role: "QA/QC Engineer", email: "a.petrova@cf-ai.com" },
            ].map((m) => (
              <div
                key={m.name}
                className="flex items-center gap-3 p-3 border border-[#E5E7EB] rounded-md hover:border-[#C7D2FE] transition-colors"
              >
                <Avatar name={m.name} size={40} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#111827]">{m.name}</div>
                  <div className="text-xs text-[#6B7280]">{m.role}</div>
                  <div className="text-[11px] text-[#9CA3AF] truncate">{m.email}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "documents" && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { n: "Contract Agreement.pdf", s: "2.4 MB", d: "Jan 12" },
            { n: "Site Survey Report.pdf", s: "8.1 MB", d: "Jan 08" },
            { n: "Structural Drawings.dwg", s: "12.6 MB", d: "Dec 22" },
            { n: "MEP Coordination.pdf", s: "5.3 MB", d: "Dec 15" },
            { n: "Permits & Approvals.pdf", s: "1.8 MB", d: "Dec 02" },
            { n: "Material Specs.xlsx", s: "980 KB", d: "Nov 28" },
            { n: "Method Statement.docx", s: "640 KB", d: "Nov 20" },
            { n: "Risk Assessment.pdf", s: "3.2 MB", d: "Nov 14" },
          ].map((d) => (
            <div
              key={d.n}
              className="bg-white border border-[#E5E7EB] rounded-lg p-4 hover:border-[#C7D2FE] transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center mb-2">
                <FileText size={15} />
              </div>
              <div className="text-sm font-medium text-[#111827] truncate">
                {d.n}
              </div>
              <div className="text-[11px] text-[#6B7280] num mt-0.5">
                {d.s} · {d.d}
              </div>
            </div>
          ))}
        </div>
      )}
    </Shell>
  );
}
