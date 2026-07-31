"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  AlertTriangle,
  Package,
  ArrowDownToLine,
  ArrowUpFromLine,
  ArrowLeftRight,
  Scan,
  Filter,
  Download,
  MapPin,
  Boxes,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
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
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import {
  inventory,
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

export default function WarehousePage() {
  const router = useRouter();
  const { push } = useToasts();
  const [tab, setTab] = useState("inventory");
  const [search, setSearch] = useState("");
  const [warehouse, setWarehouse] = useState("all");
  const [showScan, setShowScan] = useState(false);

  const warehouses = Array.from(new Set(inventory.map((i) => i.warehouse)));
  const lowStock = inventory.filter((i) => i.quantity < i.minStock);
  const outOfStock = inventory.filter((i) => i.quantity === 0);
  const totalValue = inventory.reduce(
    (s, i) => s + i.quantity * i.unitCost,
    0
  );

  const filtered = inventory.filter((i) => {
    if (warehouse !== "all" && i.warehouse !== warehouse) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !i.name.toLowerCase().includes(q) &&
        !i.sku.toLowerCase().includes(q) &&
        !i.category.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  const stockByCategory = Array.from(
    inventory.reduce((acc, item) => {
      const v = acc.get(item.category) || { name: item.category, value: 0 };
      v.value += item.quantity * item.unitCost;
      acc.set(item.category, v);
      return acc;
    }, new Map<string, { name: string; value: number }>())
  ).map(([_, v]) => v);

  return (
    <Shell
      pageTitle="Warehouse"
      breadcrumbs={[{ label: "Workspace" }, { label: "Warehouse" }]}
    >
      {/* Alert banner */}
      {lowStock.length > 0 && (
        <div className="mb-6 bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-4 flex items-start gap-3">
          <div className="w-8 h-8 rounded-md bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center shrink-0">
            <AlertTriangle size={16} />
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-[#991B1B]">
              {lowStock.length} item{lowStock.length !== 1 ? "s" : ""} below minimum stock level
            </div>
            <div className="text-xs text-[#B91C1C] mt-0.5">
              {outOfStock.length} out of stock · Immediate reorder required for{" "}
              {outOfStock.map((i) => i.sku).join(", ")}
            </div>
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              push(
                "5 reorder requests generated",
                "Sent to procurement team for approval",
                "success"
              );
            }}
          >
            Auto-Reorder
          </Button>
        </div>
      )}

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Total SKUs
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {inventory.length}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Inventory Value
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {formatCurrency(totalValue, true)}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Low Stock Alerts
          </div>
          <div className="text-xl font-semibold num text-[#F97316]">
            {lowStock.length}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Warehouses
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {warehouses.length}
          </div>
        </div>
      </div>

      <Card>
        <div className="px-5 pt-4">
          <Tabs
            tabs={[
              { value: "inventory", label: "Inventory", count: filtered.length },
              { value: "movements", label: "Movements" },
              { value: "alerts", label: "Alerts", count: lowStock.length },
            ]}
            value={tab}
            onChange={setTab}
          />
        </div>

        {tab === "inventory" && (
          <>
            <div className="px-5 py-3 border-b border-[#E5E7EB] flex items-center gap-2 flex-wrap">
              <div className="flex-1 min-w-[240px] max-w-md">
                <Input
                  placeholder="Search by SKU, name, category…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  leftIcon={<Search size={14} />}
                />
              </div>
              <Select
                value={warehouse}
                onChange={(e) => setWarehouse(e.target.value)}
                className="w-44"
              >
                <option value="all">All Warehouses</option>
                {warehouses.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </Select>
              <Button
                variant="secondary"
                size="md"
                leftIcon={<Scan size={14} />}
                onClick={() => setShowScan(true)}
              >
                Scan Barcode
              </Button>
              <Button
                variant="primary"
                size="md"
                leftIcon={<Plus size={14} />}
                onClick={() => router.push("/procurement")}
              >
                Add Stock
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-slate-50/50">
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      SKU
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Item
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Warehouse
                    </th>
                    <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      On Hand
                    </th>
                    <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Min
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase w-44">
                      Stock Level
                    </th>
                    <th className="text-right px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Value
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Status
                    </th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((i) => {
                    const pct = (i.quantity / (i.minStock * 2)) * 100;
                    const status =
                      i.quantity === 0
                        ? "out"
                        : i.quantity < i.minStock
                        ? "low"
                        : "ok";
                    return (
                      <tr
                        key={i.id}
                        className="border-b border-[#E5E7EB] hover:bg-slate-50 transition-colors"
                      >
                        <td className="px-5 py-3 num font-medium text-[#1E3A8A]">
                          {i.sku}
                        </td>
                        <td className="px-5 py-3">
                          <div className="font-medium text-[#111827]">
                            {i.name}
                          </div>
                          <div className="text-[10px] text-[#6B7280]">
                            {i.category}
                          </div>
                        </td>
                        <td className="px-5 py-3 text-[#374151] text-xs">
                          <div className="flex items-center gap-1.5">
                            <MapPin size={11} className="text-[#9CA3AF]" />
                            {i.warehouse}
                          </div>
                        </td>
                        <td className="px-5 py-3 text-right num text-[#111827]">
                          {formatNumber(i.quantity)} {i.unit}
                        </td>
                        <td className="px-5 py-3 text-right num text-[#6B7280]">
                          {formatNumber(i.minStock)}
                        </td>
                        <td className="px-5 py-3 w-44">
                          <ProgressBar
                            value={Math.min(100, pct)}
                            color={
                              status === "out"
                                ? "#DC2626"
                                : status === "low"
                                ? "#F97316"
                                : "#22C55E"
                            }
                            size="sm"
                          />
                        </td>
                        <td className="px-5 py-3 text-right num font-medium text-[#111827]">
                          {formatCurrency(i.quantity * i.unitCost, true)}
                        </td>
                        <td className="px-5 py-3">
                          {status === "out" ? (
                            <Badge variant="danger">Out of Stock</Badge>
                          ) : status === "low" ? (
                            <Badge variant="warning">Low Stock</Badge>
                          ) : (
                            <Badge variant="success">In Stock</Badge>
                          )}
                        </td>
                        <td className="px-5 py-3">
                          <Dropdown
                            trigger={
                              <button className="text-[#9CA3AF] hover:text-[#111827] p-1">
                                <MoreHorizontal size={15} />
                              </button>
                            }
                          >
                            <DropdownItem icon={<ArrowDownToLine size={13} />}>
                              Receive stock
                            </DropdownItem>
                            <DropdownItem icon={<ArrowUpFromLine size={13} />}>
                              Issue stock
                            </DropdownItem>
                            <DropdownItem icon={<ArrowLeftRight size={13} />}>
                              Transfer
                            </DropdownItem>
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

        {tab === "movements" && (
          <div className="p-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-5">
              {[
                {
                  type: "incoming",
                  title: "Incoming",
                  count: 12,
                  color: "#22C55E",
                  icon: ArrowDownToLine,
                },
                {
                  type: "outgoing",
                  title: "Outgoing",
                  count: 28,
                  color: "#F59E0B",
                  icon: ArrowUpFromLine,
                },
                {
                  type: "transfers",
                  title: "Transfers",
                  count: 4,
                  color: "#1E3A8A",
                  icon: ArrowLeftRight,
                },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.type}
                    className="border border-[#E5E7EB] rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-8 h-8 rounded-md flex items-center justify-center text-white"
                          style={{ background: m.color }}
                        >
                          <Icon size={15} />
                        </div>
                        <h3 className="text-sm font-semibold text-[#111827]">
                          {m.title}
                        </h3>
                      </div>
                      <span className="text-xl font-semibold num text-[#111827]">
                        {m.count}
                      </span>
                    </div>
                    <div className="text-xs text-[#6B7280]">Last 7 days</div>
                  </div>
                );
              })}
            </div>

            <div className="text-sm font-semibold text-[#111827] mb-3">
              Recent Movements
            </div>
            <div className="space-y-2">
              {[
                {
                  t: "incoming",
                  item: "Reinforcement Bar 16mm",
                  qty: 480,
                  unit: "ton",
                  from: "Hadeed (SABIC)",
                  to: "WH-RUH-01",
                  time: "1h ago",
                },
                {
                  t: "outgoing",
                  item: "Portland Cement OPC 50kg",
                  qty: 1200,
                  unit: "bag",
                  from: "WH-RUH-01",
                  to: "PRJ-2024-001 Site",
                  time: "3h ago",
                },
                {
                  t: "transfers",
                  item: "Hollow Concrete Block 20cm",
                  qty: 2400,
                  unit: "pcs",
                  from: "WH-DXB-02",
                  to: "WH-DXB-01",
                  time: "5h ago",
                },
                {
                  t: "incoming",
                  item: "Porcelain Tile 600x600",
                  qty: 2400,
                  unit: "m²",
                  from: "RAK Ceramics",
                  to: "WH-DXB-02",
                  time: "Yesterday",
                },
                {
                  t: "outgoing",
                  item: "Plywood Sheet 18mm",
                  qty: 60,
                  unit: "sheet",
                  from: "WH-RUH-02",
                  to: "PRJ-2024-005 Site",
                  time: "Yesterday",
                },
              ].map((m, i) => {
                const Icon =
                  m.t === "incoming"
                    ? ArrowDownToLine
                    : m.t === "outgoing"
                    ? ArrowUpFromLine
                    : ArrowLeftRight;
                const color =
                  m.t === "incoming"
                    ? "bg-[#F0FDF4] text-[#22C55E]"
                    : m.t === "outgoing"
                    ? "bg-[#FFFBEB] text-[#F59E0B]"
                    : "bg-[#EEF2FF] text-[#1E3A8A]";
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 border border-[#E5E7EB] rounded-md hover:bg-slate-50 transition-colors"
                  >
                    <div
                      className={`w-8 h-8 rounded-md flex items-center justify-center ${color}`}
                    >
                      <Icon size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[#111827]">
                        {m.item}
                      </div>
                      <div className="text-[11px] text-[#6B7280]">
                        {m.from} → {m.to}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold num text-[#111827]">
                        +{formatNumber(m.qty)} {m.unit}
                      </div>
                      <div className="text-[10px] text-[#6B7280] num">
                        {m.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "alerts" && (
          <div className="p-5">
            {lowStock.length === 0 ? (
              <div className="text-center py-12 text-sm text-[#6B7280]">
                All items above minimum stock threshold. ✓
              </div>
            ) : (
              <div className="space-y-2">
                {lowStock.map((i) => (
                  <div
                    key={i.id}
                    className="flex items-center gap-3 p-3 border border-[#FECACA] bg-[#FEF2F2] rounded-md"
                  >
                    <div className="w-8 h-8 rounded-md bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center shrink-0">
                      <AlertTriangle size={15} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[#991B1B]">
                        {i.name}
                      </div>
                      <div className="text-[11px] text-[#B91C1C] num">
                        SKU {i.sku} · {i.quantity} {i.unit} on hand · min{" "}
                        {i.minStock}
                      </div>
                    </div>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() =>
                        push(
                          `Reorder request created for ${i.sku}`,
                          "Sent to procurement",
                          "info"
                        )
                      }
                    >
                      Reorder
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
        <Card>
          <CardHeader
            title="Inventory Value by Category"
            description="Distribution of stock value"
          />
          <CardBody>
            <div style={{ width: "100%", height: 220 }}>
              <ResponsiveContainer>
                <BarChart
                  data={stockByCategory}
                  layout="vertical"
                  margin={{ top: 5, right: 10, left: 60, bottom: 0 }}
                >
                  <CartesianGrid stroke="#E5E7EB" horizontal={false} />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: "#6B7280" }}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: "#6B7280" }}
                    width={120}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#fff",
                      border: "1px solid #E5E7EB",
                      borderRadius: 6,
                      fontSize: 12,
                    }}
                    formatter={(v: any) => formatCurrency(v, true)}
                  />
                  <Bar dataKey="value" fill="#1E3A8A" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Warehouses" description="3 locations across the region" />
          <div className="divide-y divide-[#E5E7EB]">
            {[
              {
                code: "WH-RUH-01",
                name: "Riyadh Central",
                city: "Riyadh, KSA",
                items: 8,
                value: 4_200_000,
                util: 78,
              },
              {
                code: "WH-RUH-02",
                name: "Riyadh Aggregates",
                city: "Riyadh, KSA",
                items: 3,
                value: 86_000,
                util: 52,
              },
              {
                code: "WH-DXB-01",
                name: "Dubai Industrial",
                city: "Dubai, UAE",
                items: 3,
                value: 720_000,
                util: 88,
              },
              {
                code: "WH-DXB-02",
                name: "Dubai Finishes",
                city: "Dubai, UAE",
                items: 4,
                value: 1_140_000,
                util: 64,
              },
            ].map((w) => (
              <div key={w.code} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-sm font-semibold text-[#111827]">
                      {w.name}
                    </div>
                    <div className="text-[11px] text-[#6B7280] num">
                      {w.code} · {w.city}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold num text-[#111827]">
                      {formatCurrency(w.value, true)}
                    </div>
                    <div className="text-[10px] text-[#6B7280] num">
                      {w.items} SKUs
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#6B7280] w-12">Capacity</span>
                  <ProgressBar value={w.util} color="#1E3A8A" size="sm" className="flex-1" />
                  <span className="text-[10px] num font-semibold w-8 text-right">{w.util}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Barcode scan modal */}
      {showScan && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 anim-fade"
          onClick={() => setShowScan(false)}
        >
          <div className="absolute inset-0 bg-[#0F172A]/40" />
          <div
            className="relative bg-white rounded-lg shadow-[0_24px_48px_rgba(0,0,0,0.12)] anim-pop p-6 max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center mb-3">
                <Scan size={26} />
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-1">
                Scan Barcode
              </h3>
              <p className="text-xs text-[#6B7280] mb-4">
                Point camera at barcode to retrieve item
              </p>
              <div className="aspect-video bg-slate-100 rounded-md flex items-center justify-center mb-4 border-2 border-dashed border-[#C7D2FE]">
                <div className="text-xs text-[#6B7280]">Camera viewfinder</div>
              </div>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => {
                  push(
                    "Item located: STL-RB-16",
                    "Reinforcement Bar 16mm · 480 ton available",
                    "info"
                  );
                  setShowScan(false);
                }}
              >
                Use manual entry
              </Button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}
