"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  Filter,
  Download,
  ArrowUpDown,
  MapPin,
  MoreHorizontal,
  Calendar,
  Users,
  ChevronRight,
} from "lucide-react";
import {
  Card,
  CardHeader,
  Button,
  Input,
  Badge,
  ProgressBar,
  Dropdown,
  DropdownItem,
  DropdownSeparator,
  Avatar,
  Select,
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import { projects, statusMeta, formatCurrency } from "@/lib/data";

type SortKey = "name" | "contractValue" | "completion" | "endDate" | "status";

export default function ProjectsPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("contractValue");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = useMemo(() => {
    let list = projects.filter((p) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "all" || p.status === statusFilter;
      const matchesCategory =
        categoryFilter === "all" || p.category === categoryFilter;
      return matchesQuery && matchesStatus && matchesCategory;
    });
    list = [...list].sort((a, b) => {
      let av: any = a[sortKey];
      let bv: any = b[sortKey];
      if (sortKey === "contractValue" || sortKey === "completion") {
        av = Number(av);
        bv = Number(bv);
      }
      if (sortKey === "endDate") {
        av = new Date(av).getTime();
        bv = new Date(bv).getTime();
      }
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [query, statusFilter, categoryFilter, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const SortHeader = ({ k, children }: { k: SortKey; children: React.ReactNode }) => (
    <button
      onClick={() => toggleSort(k)}
      className="flex items-center gap-1 text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider hover:text-[#111827] transition-colors"
    >
      {children}
      <ArrowUpDown size={11} className={sortKey === k ? "text-[#1E3A8A]" : "text-[#D1D5DB]"} />
    </button>
  );

  return (
    <Shell
      pageTitle="Projects"
      breadcrumbs={[{ label: "Workspace" }, { label: "Projects" }]}
    >
      {/* Summary strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total", value: projects.length, color: "text-[#111827]" },
          {
            label: "In Progress",
            value: projects.filter((p) => p.status === "in_progress").length,
            color: "text-[#1E3A8A]",
          },
          {
            label: "Completed",
            value: projects.filter((p) => p.status === "completed").length,
            color: "text-[#22C55E]",
          },
          {
            label: "Delayed",
            value: projects.filter((p) => p.status === "delayed").length,
            color: "text-[#DC2626]",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-white border border-[#E5E7EB] rounded-lg px-4 py-3 flex items-center justify-between"
          >
            <span className="text-xs text-[#6B7280] font-medium uppercase tracking-wider">
              {s.label}
            </span>
            <span className={`text-xl font-semibold num ${s.color}`}>
              {s.value}
            </span>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader
          title="All Projects"
          description={`${filtered.length} of ${projects.length} projects`}
          action={
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="md"
                leftIcon={<Download size={14} />}
              >
                Export
              </Button>
              <Button
                variant="primary"
                size="md"
                leftIcon={<Plus size={14} />}
                onClick={() => router.push("/projects/new")}
              >
                New Project
              </Button>
            </div>
          }
        />
        <div className="px-5 py-3 border-b border-[#E5E7EB] flex items-center gap-2 flex-wrap">
          <div className="flex-1 min-w-[240px] max-w-md">
            <Input
              placeholder="Search by name, code, client, location…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leftIcon={<Search size={14} />}
            />
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-36"
          >
            <option value="all">All Statuses</option>
            <option value="in_progress">In Progress</option>
            <option value="planning">Planning</option>
            <option value="on_hold">On Hold</option>
            <option value="delayed">Delayed</option>
            <option value="completed">Completed</option>
          </Select>
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-40"
          >
            <option value="all">All Categories</option>
            <option>Infrastructure</option>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Mega Project</option>
            <option>Institutional</option>
            <option>Industrial</option>
          </Select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-slate-50/50">
                <th className="text-left px-5 py-3">
                  <SortHeader k="name">Project</SortHeader>
                </th>
                <th className="text-left px-5 py-3">Location</th>
                <th className="text-left px-5 py-3">Client</th>
                <th className="text-right px-5 py-3">
                  <SortHeader k="contractValue">Contract Value</SortHeader>
                </th>
                <th className="text-left px-5 py-3 w-44">
                  <SortHeader k="completion">Completion</SortHeader>
                </th>
                <th className="text-left px-5 py-3">
                  <SortHeader k="status">Status</SortHeader>
                </th>
                <th className="text-left px-5 py-3">Manager</th>
                <th className="text-left px-5 py-3">
                  <SortHeader k="endDate">End Date</SortHeader>
                </th>
                <th className="px-5 py-3 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const meta = statusMeta[p.status];
                return (
                  <tr
                    key={p.id}
                    onClick={() => router.push(`/projects/${p.id}`)}
                    className="border-b border-[#E5E7EB] hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3">
                      <div>
                        <div className="text-[10px] text-[#6B7280] num font-medium mb-0.5">
                          {p.code}
                        </div>
                        <div className="font-medium text-[#111827]">
                          {p.name}
                        </div>
                        <div className="text-[11px] text-[#6B7280] mt-0.5">
                          {p.category}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[#374151]">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={11} className="text-[#9CA3AF]" />
                        {p.location}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[#374151]">{p.client}</td>
                    <td className="px-5 py-3 text-right num font-medium text-[#111827]">
                      {formatCurrency(p.contractValue, true)}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <ProgressBar
                          value={p.completion}
                          color={
                            p.completion < 50
                              ? "#F59E0B"
                              : p.completion === 100
                              ? "#22C55E"
                              : "#1E3A8A"
                          }
                          className="flex-1"
                          size="sm"
                        />
                        <span className="text-xs num font-semibold w-9 text-right">
                          {p.completion}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium ${meta.bg} ${meta.text}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${meta.dot}`}
                        />
                        {meta.label}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <Avatar name={p.manager} size={24} />
                        <span className="text-xs text-[#374151]">
                          {p.manager}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-xs num text-[#6B7280]">
                      {p.endDate}
                    </td>
                    <td className="px-5 py-3">
                      <Dropdown
                        trigger={
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="text-[#9CA3AF] hover:text-[#111827] p-1"
                          >
                            <MoreHorizontal size={15} />
                          </button>
                        }
                      >
                        <DropdownItem
                          onClick={() => router.push(`/projects/${p.id}`)}
                        >
                          View details
                        </DropdownItem>
                        <DropdownItem>Edit project</DropdownItem>
                        <DropdownItem>Export report</DropdownItem>
                        <DropdownSeparator />
                        <DropdownItem danger>Archive</DropdownItem>
                      </Dropdown>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-sm text-[#6B7280]">
              No projects match your filters.
            </div>
          )}
        </div>
        <div className="px-5 py-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#6B7280]">
          <span>
            Showing <span className="num font-medium text-[#111827]">{filtered.length}</span>{" "}
            of <span className="num">{projects.length}</span> projects
          </span>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" disabled>
              Previous
            </Button>
            <Button variant="secondary" size="sm">
              Next
            </Button>
          </div>
        </div>
      </Card>
    </Shell>
  );
}
