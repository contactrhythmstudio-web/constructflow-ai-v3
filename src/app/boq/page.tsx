"use client";

import { useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  Upload,
  Filter,
  Download,
  Sparkles,
  FileSpreadsheet,
  Check,
  X,
  History,
  TrendingDown,
  TrendingUp,
  ChevronRight,
  Bot,
  Lightbulb,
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
  Modal,
  Dropdown,
  DropdownItem,
  DropdownSeparator,
  Select,
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import {
  boqItems,
  boqCategories,
  projects,
  suppliers,
  formatCurrency,
  formatNumber,
} from "@/lib/data";

export default function BOQPage() {
  const router = useRouter();
  const [projectFilter, setProjectFilter] = useState<string>("1");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("items");
  const [showImport, setShowImport] = useState(false);
  const [showSuggest, setShowSuggest] = useState(false);
  const [showRevisions, setShowRevisions] = useState<number | null>(null);
  const [approvedItems, setApprovedItems] = useState<Set<number>>(
    new Set(boqItems.filter((b) => b.approved).map((b) => b.id))
  );
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importStep, setImportStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    return boqItems.filter((b) => {
      if (projectFilter !== "all" && b.projectId !== Number(projectFilter))
        return false;
      if (categoryFilter !== "all" && b.category !== categoryFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !b.item.toLowerCase().includes(q) &&
          !b.category.toLowerCase().includes(q) &&
          !(b.supplier?.toLowerCase().includes(q) ?? false)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [projectFilter, categoryFilter, query]);

  const totalValue = filtered.reduce(
    (s, b) => s + b.quantity * b.unitPrice,
    0
  );
  const approvedCount = filtered.filter((b) => approvedItems.has(b.id)).length;
  const pendingCount = filtered.length - approvedCount;

  const project = projects.find((p) => p.id === Number(projectFilter));

  const handleApprove = (id: number) => {
    setApprovedItems((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleRevoke = (id: number) => {
    setApprovedItems((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleImport = () => {
    setShowImport(true);
    setImporting(true);
    setImportProgress(0);
    setImportStep(0);

    const steps = [
      { p: 20, s: 1, msg: "Reading file…" },
      { p: 45, s: 2, msg: "Detecting columns…" },
      { p: 70, s: 3, msg: "Matching items to catalog…" },
      { p: 92, s: 4, msg: "Validating totals…" },
      { p: 100, s: 5, msg: "Import complete" },
    ];

    steps.forEach((step, i) => {
      setTimeout(() => {
        setImportProgress(step.p);
        setImportStep(step.s);
        if (i === steps.length - 1) {
          setTimeout(() => {
            setImporting(false);
          }, 600);
        }
      }, (i + 1) * 600);
    });
  };

  return (
    <Shell
      pageTitle="Bill of Quantities"
      breadcrumbs={[{ label: "Workspace" }, { label: "BOQs" }]}
    >
      {/* Project context */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg p-4 mb-6 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <Select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="w-64"
          >
            <option value="all">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.code} — {p.name}
              </option>
            ))}
          </Select>
          {project && (
            <div className="text-xs text-[#6B7280]">
              <span className="font-medium text-[#374151]">{project.client}</span>
              <span className="mx-1.5">·</span>
              <span>{project.location}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            leftIcon={<Sparkles size={14} />}
            onClick={() => setShowSuggest(true)}
          >
            AI Price Suggestions
          </Button>
          <Button
            variant="secondary"
            size="md"
            leftIcon={<Upload size={14} />}
            onClick={handleImport}
          >
            Import Excel
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus size={14} />}
            onClick={() => router.push("/boq")}
          >
            New BOQ
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Line Items
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {filtered.length}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Total Value
          </div>
          <div className="text-xl font-semibold num text-[#111827]">
            {formatCurrency(totalValue, true)}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Approved
          </div>
          <div className="text-xl font-semibold num text-[#22C55E]">
            {approvedCount}
          </div>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">
          <div className="text-[11px] font-medium text-[#6B7280] uppercase tracking-wider mb-1">
            Pending Review
          </div>
          <div className="text-xl font-semibold num text-[#F59E0B]">
            {pendingCount}
          </div>
        </div>
      </div>

      <Card>
        <Tabs
          tabs={[
            { value: "items", label: "Items", count: filtered.length },
            { value: "categories", label: "Categories", count: boqCategories.length },
            { value: "revisions", label: "Revision History" },
          ]}
          value={tab}
          onChange={setTab}
          className="px-5 pt-1"
        />

        {tab === "items" && (
          <>
            <div className="px-5 py-3 border-b border-[#E5E7EB] flex items-center gap-2 flex-wrap">
              <div className="flex-1 min-w-[240px] max-w-md">
                <Input
                  placeholder="Search items, categories, suppliers…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  leftIcon={<Search size={14} />}
                />
              </div>
              <Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-48"
              >
                <option value="all">All Categories</option>
                {boqCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
              <Button
                variant="ghost"
                size="md"
                leftIcon={<Download size={14} />}
              >
                Export
              </Button>
            </div>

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
                      Quantity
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
                      Rev
                    </th>
                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                      Status
                    </th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b) => {
                    const isApproved = approvedItems.has(b.id);
                    const supplier = suppliers.find((s) => s.name === b.supplier);
                    return (
                      <tr
                        key={b.id}
                        className="border-b border-[#E5E7EB] hover:bg-slate-50 transition-colors"
                      >
                        <td className="px-5 py-3">
                          <div className="font-medium text-[#111827]">
                            {b.item}
                          </div>
                          {supplier && (
                            <div className="text-[10px] text-[#6B7280] num mt-0.5">
                              Last quoted: ${(b.unitPrice * 0.95).toFixed(2)}
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-3 text-[#374151]">{b.category}</td>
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
                        <td className="px-5 py-3 text-[#374151]">
                          {b.supplier || (
                            <span className="text-[#9CA3AF] italic">
                              Unassigned
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3">
                          <button
                            onClick={() => setShowRevisions(b.id)}
                            className="inline-flex items-center gap-1 text-xs num text-[#1E3A8A] hover:underline"
                          >
                            <History size={11} /> v{b.revision}
                          </button>
                        </td>
                        <td className="px-5 py-3">
                          {isApproved ? (
                            <Badge variant="success">Approved</Badge>
                          ) : (
                            <Badge variant="warning">Pending</Badge>
                          )}
                        </td>
                        <td className="px-5 py-3">
                          {isApproved ? (
                            <button
                              onClick={() => handleRevoke(b.id)}
                              className="text-xs text-[#DC2626] hover:underline"
                            >
                              Revoke
                            </button>
                          ) : (
                            <button
                              onClick={() => handleApprove(b.id)}
                              className="text-xs text-[#1E3A8A] hover:underline font-medium"
                            >
                              Approve
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === "categories" && (
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {boqCategories.map((c) => {
              const items = boqItems.filter((b) => b.category === c);
              const total = items.reduce((s, b) => s + b.quantity * b.unitPrice, 0);
              return (
                <div
                  key={c}
                  className="border border-[#E5E7EB] rounded-lg p-4 hover:border-[#C7D2FE] transition-colors cursor-pointer"
                  onClick={() => setCategoryFilter(c)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="w-8 h-8 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center">
                      <FileSpreadsheet size={14} />
                    </div>
                    <span className="text-[10px] text-[#6B7280] num font-medium">
                      {items.length} items
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#111827] mb-1">
                    {c}
                  </h4>
                  <p className="text-[11px] text-[#6B7280] num">
                    {formatCurrency(total, true)} total value
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {tab === "revisions" && (
          <div className="p-5 space-y-3">
            {[
              {
                v: 3,
                d: "Jan 24, 2025",
                by: "Layla Hassan",
                changes: 12,
                note: "MEP category updated with new HVAC quantities and chiller pricing",
              },
              {
                v: 2,
                d: "Jan 08, 2025",
                by: "Layla Hassan",
                changes: 8,
                note: "Re-added structural steel sections, added edge protection system",
              },
              {
                v: 1,
                d: "Dec 15, 2024",
                by: "Khalid Al-Mansoori",
                changes: 0,
                note: "Initial BOQ created from project requirements",
              },
            ].map((r) => (
              <div
                key={r.v}
                className="flex items-start gap-3 p-4 border border-[#E5E7EB] rounded-lg"
              >
                <div className="w-9 h-9 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center shrink-0 num font-semibold text-xs">
                  v{r.v}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-[#111827]">
                      Revision v{r.v}
                    </span>
                    <span className="text-[10px] text-[#6B7280] num">
                      · {r.d}
                    </span>
                    {r.changes > 0 && (
                      <Badge variant="primary">{r.changes} changes</Badge>
                    )}
                  </div>
                  <p className="text-xs text-[#374151]">{r.note}</p>
                  <p className="text-[11px] text-[#6B7280] mt-1">by {r.by}</p>
                </div>
                <Button variant="ghost" size="sm">
                  Compare
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Import modal */}
      <Modal
        open={showImport}
        onClose={() => !importing && setShowImport(false)}
        title="Import BOQ from Excel"
        description="Upload a .xlsx or .csv file to bulk-add line items"
      >
        {!importing ? (
          <div className="space-y-4">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-8 text-center hover:border-[#C7D2FE] hover:bg-[#F8FAFC] cursor-pointer transition-colors"
            >
              <Upload size={28} className="mx-auto text-[#6B7280] mb-2" />
              <p className="text-sm font-medium text-[#111827]">
                Drop your Excel file here
              </p>
              <p className="text-xs text-[#6B7280] mt-1">
                or click to browse · .xlsx, .xls, .csv up to 25MB
              </p>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".xlsx,.xls,.csv"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    handleImport();
                  }
                }}
              />
            </div>
            <div className="text-xs text-[#6B7280] bg-[#EEF2FF] border border-[#C7D2FE] rounded-md p-3 flex items-start gap-2">
              <Sparkles size={14} className="text-[#1E3A8A] mt-0.5 shrink-0" />
              <div>
                <span className="font-medium text-[#1E3A8A]">AI-powered mapping</span>{" "}
                — we'll automatically detect columns, match items to your catalog,
                and suggest optimal unit prices.
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button variant="ghost" onClick={() => setShowImport(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleImport}>
                Start Import
              </Button>
            </div>
          </div>
        ) : (
          <div className="py-6">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center mx-auto mb-3">
                <Bot size={20} />
              </div>
              <h3 className="text-base font-semibold text-[#111827]">
                AI is processing your file
              </h3>
              <p className="text-xs text-[#6B7280] mt-1">
                This usually takes 10-20 seconds
              </p>
            </div>
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-[#374151] font-medium">
                {importStep === 5 ? "Import complete" : "Processing…"}
              </span>
              <span className="num text-[#6B7280]">{importProgress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-5">
              <div
                className="h-full bg-[#1E3A8A] rounded-full transition-all duration-300"
                style={{ width: `${importProgress}%` }}
              />
            </div>
            <ul className="space-y-2 text-sm">
              {[
                "Reading file structure",
                "Detecting columns (Item, Qty, Unit, Price)",
                "Matching items to supplier catalog",
                "Validating totals & detecting anomalies",
                "Import complete",
              ].map((step, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-xs"
                >
                  {importStep > i + 1 ? (
                    <Check size={14} className="text-[#22C55E]" />
                  ) : importStep === i + 1 ? (
                    <span className="w-3.5 h-3.5 border-2 border-[#1E3A8A] border-r-transparent rounded-full animate-spin" />
                  ) : (
                    <span className="w-3.5 h-3.5 rounded-full border border-[#E5E7EB]" />
                  )}
                  <span
                    className={
                      importStep >= i + 1
                        ? "text-[#111827] font-medium"
                        : "text-[#9CA3AF]"
                    }
                  >
                    {step}
                  </span>
                </li>
              ))}
            </ul>
            {importStep === 5 && (
              <div className="mt-5 bg-[#F0FDF4] border border-[#BBF7D0] rounded-md p-3 text-sm flex items-center gap-2 text-[#166534]">
                <Check size={14} />
                <div>
                  Imported <strong>47 line items</strong> across{" "}
                  <strong>6 categories</strong> — review and approve.
                </div>
              </div>
            )}
            <div className="mt-5 flex items-center justify-end gap-2">
              <Button
                variant="primary"
                disabled={importStep !== 5}
                onClick={() => setShowImport(false)}
              >
                Review Items
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* AI Price Suggestions modal */}
      <Modal
        open={showSuggest}
        onClose={() => setShowSuggest(false)}
        title="AI Price Suggestions"
        description="Based on market data, recent quotes, and supplier history"
        size="lg"
      >
        <div className="space-y-3">
          {[
            {
              item: "C50/60 Ready-mix Concrete",
              current: 142,
              suggested: 138,
              reason: "Market down 2.8% — bulk order from 3 projects could unlock volume discount",
              savings: 113600,
            },
            {
              item: "Structural Steel Sections",
              current: 1320,
              suggested: 1295,
              reason: "Steel index dropped; Zamil Steel has 1.9% spare capacity",
              savings: 155000,
            },
            {
              item: "HV Power Cables 33kV",
              current: 38.5,
              suggested: 41.2,
              reason: "Copper price up 7% — recommend locking price now with Nexans",
              savings: -38340,
            },
            {
              item: "Unitized Curtain Wall",
              current: 580,
              suggested: 562,
              reason: "Alumil S.A. has new EU manufacturing line with 3% cost reduction",
              savings: 396000,
            },
          ].map((s, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-4 border border-[#E5E7EB] rounded-lg hover:border-[#C7D2FE] transition-colors"
            >
              <div
                className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${
                  s.savings > 0
                    ? "bg-[#F0FDF4] text-[#22C55E]"
                    : "bg-[#FEF2F2] text-[#DC2626]"
                }`}
              >
                {s.savings > 0 ? (
                  <TrendingDown size={16} />
                ) : (
                  <TrendingUp size={16} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-[#111827]">
                    {s.item}
                  </span>
                  <span
                    className={`text-xs font-medium num ${
                      s.savings > 0 ? "text-[#22C55E]" : "text-[#DC2626]"
                    }`}
                  >
                    {s.savings > 0 ? "+" : ""}
                    {formatCurrency(Math.abs(s.savings), true)} {s.savings > 0 ? "savings" : "cost increase"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#6B7280] mb-1.5">
                  <span>
                    Current: <span className="num text-[#111827]">${s.current}</span>
                  </span>
                  <ChevronRight size={11} />
                  <span>
                    AI suggested:{" "}
                    <span className="num text-[#1E3A8A] font-medium">
                      ${s.suggested}
                    </span>
                  </span>
                </div>
                <p className="text-xs text-[#6B7280] flex items-start gap-1.5">
                  <Lightbulb size={11} className="mt-0.5 shrink-0 text-[#F59E0B]" />
                  {s.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-end gap-2">
          <Button variant="ghost" onClick={() => setShowSuggest(false)}>
            Dismiss
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              setShowSuggest(false);
              setShowImport(false);
            }}
          >
            Apply 3 of 4 suggestions
          </Button>
        </div>
      </Modal>

      {/* Revisions modal */}
      <Modal
        open={showRevisions !== null}
        onClose={() => setShowRevisions(null)}
        title="Revision History"
        description="Track all changes to this BOQ line item"
      >
        {showRevisions !== null &&
          (() => {
            const item = boqItems.find((b) => b.id === showRevisions);
            if (!item) return null;
            return (
              <div className="space-y-3">
                <div className="p-4 bg-slate-50 border border-[#E5E7EB] rounded-lg">
                  <div className="text-sm font-semibold text-[#111827]">
                    {item.item}
                  </div>
                  <div className="text-xs text-[#6B7280] mt-1">
                    Current: ${item.unitPrice}/{item.unit} · Rev v{item.revision}
                  </div>
                </div>
                {[
                  {
                    v: 3,
                    d: "Jan 24, 2025",
                    by: "Layla Hassan",
                    change: "Quantity increased from 26,800 to 28,400 m³",
                    type: "modified",
                  },
                  {
                    v: 2,
                    d: "Jan 08, 2025",
                    by: "Layla Hassan",
                    change: "Unit price updated $148 → $142 (bulk discount applied)",
                    type: "modified",
                  },
                  {
                    v: 1,
                    d: "Dec 15, 2024",
                    by: "Khalid Al-Mansoori",
                    change: "Item created from initial estimate",
                    type: "created",
                  },
                ].map((r) => (
                  <div
                    key={r.v}
                    className="flex items-start gap-3 p-3 border border-[#E5E7EB] rounded-md"
                  >
                    <div className="w-8 h-8 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center shrink-0 num font-semibold text-xs">
                      v{r.v}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-[#6B7280] num mb-0.5">
                        {r.d} · {r.by}
                      </div>
                      <p className="text-sm text-[#111827]">{r.change}</p>
                    </div>
                    <Badge variant={r.type === "created" ? "primary" : "neutral"}>
                      {r.type}
                    </Badge>
                  </div>
                ))}
              </div>
            );
          })()}
      </Modal>
    </Shell>
  );
}
