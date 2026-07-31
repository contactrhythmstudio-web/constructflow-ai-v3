"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  Filter,
  Download,
  Check,
  X,
  Send,
  FileText,
  Truck,
  PackageCheck,
  Sparkles,
  MoreHorizontal,
  Eye,
  TrendingDown,
  Calendar,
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
  Modal,
  Select,
  Dropdown,
  DropdownItem,
  DropdownSeparator,
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import {
  purchaseOrders,
  poStatusMeta,
  projects,
  suppliers,
  boqItems,
  formatCurrency,
  formatNumber,
} from "@/lib/data";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useToasts } from "@/lib/use-toasts";

export default function ProcurementPage() {
  const router = useRouter();
  const { push } = useToasts();
  const [tab, setTab] = useState("orders");
  const [statusFilter, setStatusFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [poItems, setPOItems] = useState(purchaseOrders);
  const [showCreate, setShowCreate] = useState(false);
  const [showRFQ, setShowRFQ] = useState(false);
  const [selectedPO, setSelectedPO] = useState<typeof purchaseOrders[0] | null>(null);

  const counts = {
    all: poItems.length,
    pending: poItems.filter((p) => p.status === "pending_approval").length,
    approved: poItems.filter((p) => p.status === "approved" || p.status === "shipped" || p.status === "delivered").length,
    draft: poItems.filter((p) => p.status === "draft").length,
  };

  const filtered = poItems.filter((p) => {
    if (statusFilter !== "all") {
      if (statusFilter === "approved" && !["approved", "shipped", "delivered"].includes(p.status)) return false;
      if (p.status !== statusFilter) return false;
    }
    if (projectFilter !== "all" && p.projectId !== Number(projectFilter)) return false;
    if (search) {
      const s = search.toLowerCase();
      const supplier = suppliers.find((sup) => sup.id === p.supplierId);
      if (
        !p.code.toLowerCase().includes(s) &&
        !(supplier?.name.toLowerCase().includes(s) ?? false)
      ) {
        return false;
      }
    }
    return true;
  });

  const handleApprove = (id: number) => {
    const po = poItems.find((p) => p.id === id);
    setPOItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "approved" as const } : p))
    );
    push(
      `Purchase Order ${po?.code} approved`,
      "Supplier has been notified via email and SMS",
      "success"
    );
  };

  const handleReject = (id: number) => {
    setPOItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "cancelled" as const } : p))
    );
    push("Purchase order rejected", "Reason sent to procurement team", "info");
  };

  const handleMarkShipped = (id: number) => {
    setPOItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "shipped" as const } : p))
    );
    push("Marked as shipped", "Tracking number added to PO", "success");
  };

  const handleMarkDelivered = (id: number) => {
    setPOItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "delivered" as const } : p))
    );
    push("Delivery confirmed", "Inventory auto-updated", "success");
  };

  // Mock chart data
  const monthlyPOs = [
    { m: "Aug", count: 8, value: 1.2 },
    { m: "Sep", count: 12, value: 2.4 },
    { m: "Oct", count: 14, value: 2.8 },
    { m: "Nov", count: 18, value: 3.6 },
    { m: "Dec", count: 22, value: 4.8 },
    { m: "Jan", count: 26, value: 6.2 },
  ];

  return (
    <Shell
      pageTitle="Procurement"
      breadcrumbs={[{ label: "Workspace" }, { label: "Procurement" }]}
    >
      {/* Quick actions strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <button
          onClick={() => setShowCreate(true)}
          className="bg-white border border-[#E5E7EB] rounded-lg p-4 hover:border-[#C7D2FE] transition-colors text-left group"
        >
          <div className="w-9 h-9 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center mb-2 group-hover:bg-[#1E3A8A] group-hover:text-white transition-colors">
            <Plus size={16} />
          </div>
          <div className="text-sm font-semibold text-[#111827]">Create PO</div>
          <div className="text-[11px] text-[#6B7280] mt-0.5">
            From approved BOQ items
          </div>
        </button>
        <button
          onClick={() => setShowRFQ(true)}
          className="bg-white border border-[#E5E7EB] rounded-lg p-4 hover:border-[#C7D2FE] transition-colors text-left group"
        >
          <div className="w-9 h-9 rounded-md bg-[#FFFBEB] text-[#F59E0B] flex items-center justify-center mb-2 group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
            <Send size={16} />
          </div>
          <div className="text-sm font-semibold text-[#111827]">Send RFQ</div>
          <div className="text-[11px] text-[#6B7280] mt-0.5">
            Request quotes from suppliers
          </div>
        </button>
        <button
          onClick={() => router.push("/suppliers")}
          className="bg-white border border-[#E5E7EB] rounded-lg p-4 hover:border-[#C7D2FE] transition-colors text-left group"
        >
          <div className="w-9 h-9 rounded-md bg-[#F0FDF4] text-[#22C55E] flex items-center justify-center mb-2 group-hover:bg-[#22C55E] group-hover:text-white transition-colors">
            <FileText size={16} />
          </div>
          <div className="text-sm font-semibold text-[#111827]">Compare Quotes</div>
          <div className="text-[11px] text-[#6B7280] mt-0.5">
            AI-ranked supplier options
          </div>
        </button>
        <button
          onClick={() => router.push("/reports")}
          className="bg-white border border-[#E5E7EB] rounded-lg p-4 hover:border-[#C7D2FE] transition-colors text-left group"
        >
          <div className="w-9 h-9 rounded-md bg-slate-100 text-[#6B7280] flex items-center justify-center mb-2 group-hover:bg-[#1E3A8A] group-hover:text-white transition-colors">
            <Download size={16} />
          </div>
          <div className="text-sm font-semibold text-[#111827]">Export Report</div>
          <div className="text-[11px] text-[#6B7280] mt-0.5">
            PDF / Excel / CSV
          </div>
        </button>
      </div>

      {/* Status tabs */}
      <Card>
        <div className="px-5 pt-4 flex items-center justify-between flex-wrap gap-3">
          <Tabs
            tabs={[
              { value: "all", label: "All", count: counts.all },
              { value: "pending_approval", label: "Pending", count: counts.pending },
              { value: "approved", label: "Approved", count: counts.approved },
              { value: "draft", label: "Drafts", count: counts.draft },
            ]}
            value={statusFilter}
            onChange={setStatusFilter}
          />
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="md"
              leftIcon={<Plus size={14} />}
              onClick={() => setShowCreate(true)}
            >
              New PO
            </Button>
          </div>
        </div>

        <div className="px-5 py-3 border-b border-[#E5E7EB] flex items-center gap-2 flex-wrap">
          <div className="flex-1 min-w-[240px] max-w-md">
            <Input
              placeholder="Search by PO code or supplier…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search size={14} />}
            />
          </div>
          <Select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="w-56"
          >
            <option value="all">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-slate-50/50">
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                  PO
                </th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                  Project
                </th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                  Supplier
                </th>
                <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                  Items
                </th>
                <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                  Total
                </th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                  Status
                </th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                  Delivery
                </th>
                <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((po) => {
                const project = projects.find((p) => p.id === po.projectId);
                const supplier = suppliers.find((s) => s.id === po.supplierId);
                const m = poStatusMeta[po.status];
                return (
                  <tr
                    key={po.id}
                    className="border-b border-[#E5E7EB] hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-5 py-3">
                      <button
                        onClick={() => setSelectedPO(po)}
                        className="num font-medium text-[#1E3A8A] hover:underline"
                      >
                        {po.code}
                      </button>
                      <div className="text-[10px] text-[#6B7280] num mt-0.5">
                        Created {po.createdAt}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[#374151] max-w-[200px] truncate">
                      {project?.name}
                    </td>
                    <td className="px-5 py-3">
                      <button
                        onClick={() => router.push("/suppliers")}
                        className="text-[#111827] hover:text-[#1E3A8A] text-left"
                      >
                        <div className="font-medium">{supplier?.name}</div>
                        <div className="text-[10px] text-[#6B7280] flex items-center gap-1.5 mt-0.5">
                          <span>★ {supplier?.rating}</span>
                          <span>·</span>
                          <span className="num">{supplier?.onTime}% on time</span>
                        </div>
                      </button>
                    </td>
                    <td className="px-5 py-3 text-right num text-[#111827]">
                      {po.items}
                    </td>
                    <td className="px-5 py-3 text-right num font-medium text-[#111827]">
                      {formatCurrency(po.total, true)}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium ${m.bg} ${m.text}`}
                      >
                        {po.status === "shipped" && <Truck size={11} />}
                        {po.status === "delivered" && <PackageCheck size={11} />}
                        {m.label}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-xs num text-[#6B7280]">
                      {po.expectedDelivery}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {po.status === "pending_approval" && (
                          <>
                            <button
                              onClick={() => handleApprove(po.id)}
                              className="h-7 px-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-white text-[11px] font-medium rounded-md flex items-center gap-1 transition-colors"
                            >
                              <Check size={11} strokeWidth={3} /> Approve
                            </button>
                            <button
                              onClick={() => handleReject(po.id)}
                              className="h-7 px-2.5 border border-[#E5E7EB] text-[#DC2626] hover:bg-[#FEF2F2] text-[11px] font-medium rounded-md flex items-center gap-1 transition-colors"
                            >
                              <X size={11} strokeWidth={3} /> Reject
                            </button>
                          </>
                        )}
                        {po.status === "approved" && (
                          <button
                            onClick={() => handleMarkShipped(po.id)}
                            className="h-7 px-2.5 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white text-[11px] font-medium rounded-md transition-colors"
                          >
                            Mark shipped
                          </button>
                        )}
                        {po.status === "shipped" && (
                          <button
                            onClick={() => handleMarkDelivered(po.id)}
                            className="h-7 px-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-white text-[11px] font-medium rounded-md transition-colors"
                          >
                            Mark delivered
                          </button>
                        )}
                        <Dropdown
                          trigger={
                            <button className="w-7 h-7 text-[#9CA3AF] hover:text-[#111827] hover:bg-slate-100 rounded-md flex items-center justify-center">
                              <MoreHorizontal size={14} />
                            </button>
                          }
                        >
                          <DropdownItem icon={<Eye size={13} />}>
                            View details
                          </DropdownItem>
                          <DropdownItem>Print PO</DropdownItem>
                          <DropdownItem>Email supplier</DropdownItem>
                          <DropdownSeparator />
                          <DropdownItem danger>Cancel PO</DropdownItem>
                        </Dropdown>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#E5E7EB] text-xs text-[#6B7280]">
          Showing <span className="num font-medium text-[#111827]">{filtered.length}</span>{" "}
          purchase orders · Total value{" "}
          <span className="num font-medium text-[#111827]">
            {formatCurrency(
              filtered.reduce((s, p) => s + p.total, 0),
              true
            )}
          </span>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
        <Card>
          <CardHeader
            title="Monthly Procurement Volume"
            description="Orders created by month"
          />
          <CardBody>
            <div style={{ width: "100%", height: 220 }}>
              <ResponsiveContainer>
                <BarChart data={monthlyPOs} margin={{ top: 10, right: 5, left: 0, bottom: 0 }}>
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
                  <Bar dataKey="count" fill="#1E3A8A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Top Suppliers by Value"
            description="Last 6 months"
            action={
              <button
                onClick={() => router.push("/suppliers")}
                className="text-xs text-[#1E3A8A] hover:underline font-medium flex items-center gap-1"
              >
                View all <ChevronRight size={12} />
              </button>
            }
          />
          <div className="divide-y divide-[#E5E7EB]">
            {suppliers
              .sort((a, b) => b.totalValue - a.totalValue)
              .slice(0, 5)
              .map((s, i) => (
                <div
                  key={s.id}
                  onClick={() => router.push("/suppliers")}
                  className="px-5 py-3 hover:bg-slate-50 cursor-pointer flex items-center gap-3"
                >
                  <div className="w-7 h-7 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center num font-semibold text-xs">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-[#111827] truncate">
                      {s.name}
                    </div>
                    <div className="text-[11px] text-[#6B7280]">
                      {s.totalOrders} orders · ★ {s.rating}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold num text-[#111827]">
                      {formatCurrency(s.totalValue, true)}
                    </div>
                    <div className="text-[10px] text-[#6B7280] num">
                      {s.onTime}% on time
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>

      {/* Create PO Modal */}
      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Create Purchase Order"
        description="Generate a new PO from approved BOQ items"
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowCreate(false)}>
              Cancel
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                push("PO saved as draft", "You can continue editing later", "info");
                setShowCreate(false);
              }}
            >
              Save as Draft
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                push("PO-2025-0054 created", "Sent to supplier for confirmation", "success");
                setShowCreate(false);
              }}
            >
              Submit for Approval
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                Project
              </label>
              <Select className="w-full">
                {projects.slice(0, 5).map((p) => (
                  <option key={p.id}>{p.name}</option>
                ))}
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                Supplier
              </label>
              <Select className="w-full">
                {suppliers.slice(0, 5).map((s) => (
                  <option key={s.id}>{s.name}</option>
                ))}
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                Delivery Date
              </label>
              <Input type="date" defaultValue="2025-02-15" />
            </div>
            <div>
              <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                Payment Terms
              </label>
              <Select className="w-full">
                <option>Net 30</option>
                <option>Net 45</option>
                <option>Net 60</option>
                <option>50% Advance / 50% on Delivery</option>
              </Select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#374151] mb-1.5 block">
              Items (auto-filled from approved BOQ)
            </label>
            <div className="border border-[#E5E7EB] rounded-md divide-y divide-[#E5E7EB] max-h-48 overflow-y-auto">
              {boqItems.slice(0, 4).map((b) => (
                <div
                  key={b.id}
                  className="flex items-center gap-2 p-2.5 text-xs"
                >
                  <input type="checkbox" defaultChecked className="rounded" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[#111827] truncate">
                      {b.item}
                    </div>
                    <div className="text-[10px] text-[#6B7280] num">
                      {formatNumber(b.quantity)} {b.unit} · ${b.unitPrice}
                    </div>
                  </div>
                  <div className="num font-medium text-[#111827]">
                    {formatCurrency(b.quantity * b.unitPrice, true)}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-md p-3 flex items-center justify-between">
            <span className="text-xs text-[#6B7280]">Estimated Total</span>
            <span className="text-base font-semibold num text-[#111827]">
              {formatCurrency(2_440_000, true)}
            </span>
          </div>
        </div>
      </Modal>

      {/* RFQ Modal */}
      <Modal
        open={showRFQ}
        onClose={() => setShowRFQ(false)}
        title="Request for Quotation"
        description="Send RFQ to multiple suppliers for comparison"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowRFQ(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              leftIcon={<Send size={14} />}
              onClick={() => {
                push(
                  "RFQ sent to 4 suppliers",
                  "Deadline for responses: 5 business days",
                  "success"
                );
                setShowRFQ(false);
              }}
            >
              Send RFQ
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-[#374151] mb-1.5 block">
              Item / Material
            </label>
            <Input placeholder="e.g. C50/60 Ready-mix Concrete" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                Quantity
              </label>
              <Input placeholder="28,400" type="number" />
            </div>
            <div>
              <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                Unit
              </label>
              <Select className="w-full">
                <option>m³</option>
                <option>ton</option>
                <option>m²</option>
                <option>pcs</option>
                <option>m</option>
              </Select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#374151] mb-1.5 block">
              Suppliers
            </label>
            <div className="border border-[#E5E7EB] rounded-md divide-y divide-[#E5E7EB] max-h-44 overflow-y-auto">
              {suppliers.slice(0, 5).map((s, i) => (
                <label
                  key={s.id}
                  className="flex items-center gap-2.5 p-2.5 hover:bg-slate-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    defaultChecked={i < 4}
                    className="rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-[#111827]">
                      {s.name}
                    </div>
                    <div className="text-[10px] text-[#6B7280]">
                      {s.category} · ★ {s.rating}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#374151] mb-1.5 block">
              Response deadline
            </label>
            <Input type="date" defaultValue="2025-02-05" />
          </div>
        </div>
      </Modal>

      {/* PO Detail Modal */}
      <Modal
        open={selectedPO !== null}
        onClose={() => setSelectedPO(null)}
        title={selectedPO ? `Purchase Order ${selectedPO.code}` : ""}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setSelectedPO(null)}>
              Close
            </Button>
            <Button variant="secondary">Print PDF</Button>
            {selectedPO?.status === "pending_approval" && (
              <Button
                variant="primary"
                onClick={() => {
                  if (selectedPO) {
                    handleApprove(selectedPO.id);
                    setSelectedPO(null);
                  }
                }}
              >
                Approve PO
              </Button>
            )}
          </>
        }
      >
        {selectedPO && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Project
                </div>
                <div className="text-sm font-medium text-[#111827]">
                  {projects.find((p) => p.id === selectedPO.projectId)?.name}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Supplier
                </div>
                <div className="text-sm font-medium text-[#111827]">
                  {suppliers.find((s) => s.id === selectedPO.supplierId)?.name}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Total
                </div>
                <div className="text-sm font-medium num text-[#111827]">
                  {formatCurrency(selectedPO.total, true)}
                </div>
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-2">
                Line Items ({selectedPO.items})
              </div>
              <div className="border border-[#E5E7EB] rounded-md divide-y divide-[#E5E7EB]">
                {Array.from({ length: Math.min(selectedPO.items, 4) }).map(
                  (_, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 text-xs"
                    >
                      <div className="w-7 h-7 rounded-md bg-slate-100 flex items-center justify-center text-[#6B7280] num font-semibold">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-[#111827]">
                          C50/60 Ready-mix Concrete
                        </div>
                        <div className="text-[10px] text-[#6B7280] num">
                          2,800 m³ × $142
                        </div>
                      </div>
                      <div className="num font-medium text-[#111827]">
                        {formatCurrency(397_600, true)}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Shell>
  );
}
