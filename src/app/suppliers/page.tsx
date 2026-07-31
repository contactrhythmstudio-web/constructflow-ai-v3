"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  Star,
  MapPin,
  Filter,
  Download,
  Mail,
  Phone,
  FileText,
  TrendingUp,
  Package,
  Award,
  Clock,
  Check,
  ChevronRight,
  Sparkles,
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
  Modal,
  ProgressBar,
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import {
  suppliers,
  formatCurrency,
  purchaseOrders,
  boqItems,
  projects,
  supplierQuotations,
} from "@/lib/data";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Line,
  LineChart,
} from "recharts";
import { useToasts } from "@/lib/use-toasts";

export default function SuppliersPage() {
  const router = useRouter();
  const { push } = useToasts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"rating" | "value" | "orders" | "onTime">(
    "rating"
  );
  const [selected, setSelected] = useState<typeof suppliers[0] | null>(null);
  const [showCompare, setShowCompare] = useState(false);

  const categories = Array.from(new Set(suppliers.map((s) => s.category)));

  const filtered = suppliers
    .filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !s.name.toLowerCase().includes(q) &&
          !s.location.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "value") return b.totalValue - a.totalValue;
      if (sortBy === "orders") return b.totalOrders - a.totalOrders;
      return b.onTime - a.onTime;
    });

  return (
    <Shell
      pageTitle="Suppliers"
      breadcrumbs={[{ label: "Workspace" }, { label: "Suppliers" }]}
    >
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Total Suppliers
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {suppliers.length}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Avg Rating
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {(suppliers.reduce((s, sup) => s + sup.rating, 0) / suppliers.length).toFixed(2)}
            <span className="text-sm text-[#F59E0B] ml-1">★</span>
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Total Spend
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {formatCurrency(
              suppliers.reduce((s, sup) => s + sup.totalValue, 0),
              true
            )}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            On-Time Rate
          </div>
          <div className="text-xl font-semibold num text-[#22C55E]">
            {(
              suppliers.reduce((s, sup) => s + sup.onTime, 0) / suppliers.length
            ).toFixed(0)}
            %
          </div>
        </div>
      </div>

      <Card>
        <div className="px-5 py-3 border-b border-[#E5E7EB] flex items-center gap-2 flex-wrap">
          <div className="flex-1 min-w-[240px] max-w-md">
            <Input
              placeholder="Search suppliers…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leftIcon={<Search size={14} />}
            />
          </div>
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-48"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-44"
          >
            <option value="rating">Sort by Rating</option>
            <option value="value">Sort by Value</option>
            <option value="orders">Sort by Orders</option>
            <option value="onTime">Sort by On-Time</option>
          </Select>
          <Button
            variant="secondary"
            size="md"
            leftIcon={<Sparkles size={14} />}
            onClick={() => setShowCompare(true)}
          >
            Compare Quotes
          </Button>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((s) => (
            <div
              key={s.id}
              onClick={() => setSelected(s)}
              className="border border-[#E5E7EB] rounded-lg p-4 hover:border-[#C7D2FE] hover:shadow-[0_2px_8px_rgba(30,58,138,0.06)] transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-semibold text-[#111827] truncate">
                    {s.name}
                  </h4>
                  <p className="text-[11px] text-[#6B7280] mt-0.5 flex items-center gap-1">
                    <MapPin size={10} /> {s.location}
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-[#FFFBEB] text-[#92400E] px-1.5 py-0.5 rounded text-[11px] font-semibold num shrink-0 ml-2">
                  <Star size={10} fill="currentColor" /> {s.rating}
                </div>
              </div>
              <Badge variant="neutral" className="mb-3">
                {s.category}
              </Badge>
              <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-[#E5E7EB]">
                <div>
                  <div className="text-[10px] text-[#6B7280]">Orders</div>
                  <div className="text-xs font-semibold num text-[#111827]">
                    {s.totalOrders}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#6B7280]">Lead Time</div>
                  <div className="text-xs font-semibold num text-[#111827]">
                    {s.leadTime}d
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#6B7280]">On Time</div>
                  <div className="text-xs font-semibold num text-[#22C55E]">
                    {s.onTime}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Supplier Detail Modal */}
      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.name}
        size="xl"
        footer={
          <>
            <Button variant="ghost" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button variant="secondary" leftIcon={<Mail size={14} />}>
              Email Supplier
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                push(`RFQ sent to ${selected?.name}`, "Awaiting response", "success");
                setSelected(null);
              }}
            >
              Create RFQ
            </Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-50 border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Rating
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-semibold num text-[#111827]">
                    {selected.rating}
                  </span>
                  <Star size={14} fill="#F59E0B" className="text-[#F59E0B]" />
                </div>
              </div>
              <div className="bg-slate-50 border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Lead Time
                </div>
                <div className="text-lg font-semibold num text-[#111827]">
                  {selected.leadTime} days
                </div>
              </div>
              <div className="bg-slate-50 border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  On-Time Delivery
                </div>
                <div className="text-lg font-semibold num text-[#22C55E]">
                  {selected.onTime}%
                </div>
              </div>
              <div className="bg-slate-50 border border-[#E5E7EB] rounded-md p-3">
                <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium mb-1">
                  Years Active
                </div>
                <div className="text-lg font-semibold num text-[#111827]">
                  {selected.yearsActive}y
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="border border-[#E5E7EB] rounded-md p-4">
                <div className="text-xs font-semibold text-[#111827] mb-2">
                  Contact Information
                </div>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[#6B7280]">Contact:</span>{" "}
                    <span className="text-[#111827]">{selected.contact}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail size={11} className="text-[#9CA3AF]" />
                    <a
                      href={`mailto:${selected.email}`}
                      className="text-[#1E3A8A] hover:underline"
                    >
                      {selected.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone size={11} className="text-[#9CA3AF]" />
                    <span className="text-[#111827] num">{selected.phone}</span>
                  </div>
                </div>
              </div>
              <div className="border border-[#E5E7EB] rounded-md p-4">
                <div className="text-xs font-semibold text-[#111827] mb-2">
                  Performance
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#6B7280]">Total Spend</span>
                      <span className="font-semibold num text-[#111827]">
                        {formatCurrency(selected.totalValue, true)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#6B7280]">Orders Completed</span>
                      <span className="font-semibold num text-[#111827]">
                        {selected.totalOrders}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#6B7280]">Documents</span>
                      <span className="font-semibold num text-[#111827]">
                        {selected.documents}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#111827] mb-2">
                Performance Trend
              </div>
              <div style={{ width: "100%", height: 180 }}>
                <ResponsiveContainer>
                  <LineChart
                    data={[
                      { m: "Aug", rating: selected.rating - 0.3 },
                      { m: "Sep", rating: selected.rating - 0.1 },
                      { m: "Oct", rating: selected.rating - 0.2 },
                      { m: "Nov", rating: selected.rating + 0.1 },
                      { m: "Dec", rating: selected.rating },
                      { m: "Jan", rating: selected.rating },
                    ]}
                    margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid stroke="#E5E7EB" vertical={false} />
                    <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6B7280" }} />
                    <YAxis domain={[3.5, 5]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6B7280" }} />
                    <Tooltip
                      contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 6, fontSize: 12 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="rating"
                      stroke="#1E3A8A"
                      strokeWidth={2}
                      dot={{ fill: "#1E3A8A", r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-semibold text-[#111827]">
                  Recent Orders
                </div>
                <Badge variant="neutral">{selected.totalOrders} total</Badge>
              </div>
              <div className="border border-[#E5E7EB] rounded-md divide-y divide-[#E5E7EB] max-h-48 overflow-y-auto">
                {purchaseOrders
                  .filter((p) => p.supplierId === selected.id)
                  .map((po) => {
                    const project = projects.find((p) => p.id === po.projectId);
                    return (
                      <div key={po.id} className="flex items-center gap-3 p-3 text-xs hover:bg-slate-50">
                        <div className="num font-medium text-[#1E3A8A]">
                          {po.code}
                        </div>
                        <div className="flex-1 min-w-0 truncate text-[#374151]">
                          {project?.name}
                        </div>
                        <div className="num font-medium text-[#111827]">
                          {formatCurrency(po.total, true)}
                        </div>
                        <Badge
                          variant={
                            po.status === "delivered"
                              ? "success"
                              : po.status === "shipped"
                              ? "primary"
                              : po.status === "pending_approval"
                              ? "warning"
                              : "neutral"
                          }
                        >
                          {po.status}
                        </Badge>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Compare Quotes Modal */}
      <Modal
        open={showCompare}
        onClose={() => setShowCompare(false)}
        title="AI Quote Comparison"
        description="Compare supplier offers side by side"
        size="xl"
      >
        <div className="space-y-5">
          {supplierQuotations.map((q) => {
            const sorted = [...q.quotes].sort((a, b) => a.total - b.total);
            const winner = sorted[0];
            const highest = sorted[sorted.length - 1];
            const savings = highest.total - winner.total;
            return (
              <div key={q.id} className="border border-[#E5E7EB] rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-sm font-semibold text-[#111827]">
                      {q.item}
                    </h4>
                    <p className="text-[11px] text-[#6B7280] num mt-0.5">
                      {q.qty.toLocaleString()} {q.unit}
                    </p>
                  </div>
                  {savings > 0 && (
                    <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-md px-2.5 py-1 text-[11px] text-[#166534] font-medium">
                      <Sparkles size={10} className="inline mr-1" />
                      Save {formatCurrency(savings, true)} with {winner.supplier}
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  {sorted.map((quote, i) => (
                    <div
                      key={quote.supplier}
                      className={`flex items-center gap-3 p-2.5 rounded-md border ${
                        i === 0
                          ? "bg-[#F0FDF4] border-[#BBF7D0]"
                          : "bg-white border-[#E5E7EB]"
                      }`}
                    >
                      <div className="w-7 h-7 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center num font-semibold text-xs shrink-0">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-[#111827]">
                          {quote.supplier}
                        </div>
                        <div className="text-[10px] text-[#6B7280] num">
                          ${quote.price}/{q.unit} · {quote.lead} day lead
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold num text-[#111827]">
                          {formatCurrency(quote.total, true)}
                        </div>
                        {i === 0 && (
                          <div className="text-[10px] text-[#22C55E] font-semibold">
                            AI Recommended
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          push(
                            `Awarded to ${quote.supplier}`,
                            `Total: ${formatCurrency(quote.total, true)}`,
                            "success"
                          );
                          setShowCompare(false);
                        }}
                        className={`h-7 px-3 rounded-md text-[11px] font-medium transition-colors ${
                          i === 0
                            ? "bg-[#22C55E] hover:bg-[#16A34A] text-white"
                            : "border border-[#E5E7EB] text-[#374151] hover:bg-slate-50"
                        }`}
                      >
                        {i === 0 ? "Award" : "Select"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Modal>
    </Shell>
  );
}
