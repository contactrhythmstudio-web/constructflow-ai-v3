"use client";

import { useState } from "react";
import {
  User,
  Building2,
  Bell,
  CreditCard,
  Lock,
  Users,
  Sparkles,
  Globe,
  Mail,
  Phone,
  Check,
  Camera,
  KeyRound,
  Trash2,
  Plus,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Input,
  Badge,
  Tabs,
  Avatar,
  Select,
} from "@/components/ui";
import { Shell } from "@/components/Shell";
import { useToasts } from "@/lib/use-toasts";

export default function SettingsPage() {
  const { push } = useToasts();
  const [tab, setTab] = useState("profile");

  return (
    <Shell
      pageTitle="Settings"
      breadcrumbs={[{ label: "Workspace" }, { label: "Settings" }]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Sidebar nav */}
        <div className="lg:col-span-1">
          <Card>
            <div className="p-3">
              {[
                { id: "profile", label: "Profile", icon: User },
                { id: "organization", label: "Organization", icon: Building2 },
                { id: "team", label: "Team Members", icon: Users },
                { id: "notifications", label: "Notifications", icon: Bell },
                { id: "billing", label: "Billing & Plan", icon: CreditCard },
                { id: "security", label: "Security", icon: Lock },
                { id: "ai", label: "AI Settings", icon: Sparkles },
                { id: "integrations", label: "Integrations", icon: Globe },
              ].map((s) => {
                const Icon = s.icon;
                const active = tab === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setTab(s.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#EEF2FF] text-[#1E3A8A]"
                        : "text-[#374151] hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={15} />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Main content */}
        <div className="lg:col-span-3 space-y-4">
          {tab === "profile" && (
            <>
              <Card>
                <CardHeader title="Profile Information" description="Update your personal details" />
                <CardBody>
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#E5E7EB]">
                    <div className="relative">
                      <Avatar name="Layla Hassan" size={72} />
                      <button className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] hover:text-[#1E3A8A]">
                        <Camera size={11} />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#111827]">
                        Layla Hassan
                      </h3>
                      <p className="text-xs text-[#6B7280]">
                        Procurement Lead · Joined Mar 2023
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                        First name
                      </label>
                      <Input defaultValue="Layla" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                        Last name
                      </label>
                      <Input defaultValue="Hassan" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                        Email
                      </label>
                      <Input
                        defaultValue="l.hassan@cf-ai.com"
                        leftIcon={<Mail size={13} />}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                        Phone
                      </label>
                      <Input
                        defaultValue="+971 50 123 4567"
                        leftIcon={<Phone size={13} />}
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                        Job title
                      </label>
                      <Input defaultValue="Procurement Lead" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                        Bio
                      </label>
                      <textarea
                        rows={3}
                        defaultValue="Experienced procurement professional specializing in construction materials and supplier management across the MENA region."
                        className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-md text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2 mt-5">
                    <Button variant="ghost">Cancel</Button>
                    <Button
                      variant="primary"
                      onClick={() => push("Profile updated", "Changes saved successfully", "success")}
                    >
                      Save changes
                    </Button>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader title="Preferences" />
                <CardBody className="space-y-4">
                  {[
                    { l: "Language", d: "English (US)" },
                    { l: "Timezone", d: "Asia/Dubai (GMT+4)" },
                    { l: "Date format", d: "DD/MM/YYYY" },
                    { l: "Currency", d: "USD ($)" },
                  ].map((p) => (
                    <div
                      key={p.l}
                      className="flex items-center justify-between py-1"
                    >
                      <div>
                        <div className="text-sm text-[#111827] font-medium">
                          {p.l}
                        </div>
                        <div className="text-xs text-[#6B7280]">{p.d}</div>
                      </div>
                      <Button variant="secondary" size="sm">
                        Change
                      </Button>
                    </div>
                  ))}
                </CardBody>
              </Card>
            </>
          )}

          {tab === "organization" && (
            <Card>
              <CardHeader
                title="Organization"
                description="Manage your company profile"
              />
              <CardBody>
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#E5E7EB]">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#1E3A8A] to-[#3B5BDB] flex items-center justify-center text-white font-bold text-xl">
                    CF
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#111827]">
                      ConstructFlow Engineering Co.
                    </h3>
                    <p className="text-xs text-[#6B7280]">
                      Enterprise Plan · 124 members
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                      Company name
                    </label>
                    <Input defaultValue="ConstructFlow Engineering Co." />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                      Industry
                    </label>
                    <Select className="w-full" defaultValue="construction">
                      <option value="construction">Construction</option>
                      <option value="engineering">Engineering</option>
                      <option value="infrastructure">Infrastructure</option>
                    </Select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                      Tax ID
                    </label>
                    <Input defaultValue="300123456700003" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                      Default currency
                    </label>
                    <Select className="w-full" defaultValue="usd">
                      <option value="usd">USD ($)</option>
                      <option value="eur">EUR (€)</option>
                      <option value="aed">AED (د.إ)</option>
                      <option value="sar">SAR (ر.س)</option>
                    </Select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                      Headquarters address
                    </label>
                    <Input defaultValue="Emirates Tower One, Sheikh Zayed Road, Dubai, UAE" />
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2 mt-5">
                  <Button variant="ghost">Cancel</Button>
                  <Button variant="primary">Save changes</Button>
                </div>
              </CardBody>
            </Card>
          )}

          {tab === "team" && (
            <Card>
              <CardHeader
                title="Team Members"
                description={`${8} active members`}
                action={
                  <Button variant="primary" size="md" leftIcon={<Plus size={14} />}>
                    Invite member
                  </Button>
                }
              />
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-slate-50/50">
                      <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                        Member
                      </th>
                      <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                        Role
                      </th>
                      <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                        Projects
                      </th>
                      <th className="text-left px-5 py-3 text-[11px] font-semibold text-[#6B7280] uppercase">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { n: "Layla Hassan", r: "Procurement Lead", p: 4, a: true },
                      { n: "Khalid Al-Mansoori", r: "Project Manager", p: 2, a: true },
                      { n: "Sarah Chen", r: "Project Manager", p: 1, a: true },
                      { n: "James Whitaker", r: "Site Engineer", p: 2, a: true },
                      { n: "Priya Iyer", r: "Procurement Lead", p: 3, a: true },
                      { n: "Diego Martinez", r: "Safety Officer", p: 2, a: true },
                      { n: "Anna Petrova", r: "QA/QC Engineer", p: 3, a: true },
                      { n: "Mahmoud Ali", r: "Operator", p: 1, a: false },
                    ].map((m, i) => (
                      <tr
                        key={i}
                        className="border-b border-[#E5E7EB] hover:bg-slate-50"
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <Avatar name={m.n} size={32} />
                            <div>
                              <div className="text-sm font-medium text-[#111827]">
                                {m.n}
                              </div>
                              <div className="text-[10px] text-[#6B7280]">
                                {m.n.toLowerCase().replace(/ /g, ".")}@cf-ai.com
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-[#374151] text-xs">{m.r}</td>
                        <td className="px-5 py-3 text-xs num text-[#6B7280]">
                          {m.p}
                        </td>
                        <td className="px-5 py-3">
                          {m.a ? (
                            <Badge variant="success">Active</Badge>
                          ) : (
                            <Badge variant="neutral">Inactive</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {tab === "billing" && (
            <>
              <Card>
                <CardHeader title="Current Plan" />
                <CardBody>
                  <div className="bg-gradient-to-br from-[#1E3A8A] to-[#3B5BDB] text-white rounded-lg p-5 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-[11px] uppercase tracking-wider font-medium opacity-80">
                          Current Plan
                        </div>
                        <div className="text-2xl font-semibold mt-1">Enterprise</div>
                      </div>
                      <Sparkles size={20} className="opacity-80" />
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div>
                        <div className="opacity-70">Price</div>
                        <div className="text-base font-semibold mt-0.5 num">
                          $2,400/mo
                        </div>
                      </div>
                      <div>
                        <div className="opacity-70">AI queries</div>
                        <div className="text-base font-semibold mt-0.5 num">
                          5,000/mo
                        </div>
                      </div>
                      <div>
                        <div className="opacity-70">Team members</div>
                        <div className="text-base font-semibold mt-0.5 num">
                          Unlimited
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="secondary" leftIcon={<CreditCard size={14} />}>
                      Update payment method
                    </Button>
                    <Button variant="secondary">View invoices</Button>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader title="Usage this month" />
                <CardBody className="space-y-4">
                  {[
                    { l: "AI queries", u: 2840, m: 5000, c: "#1E3A8A" },
                    { l: "Storage", u: 4.2, m: 10, c: "#F59E0B", unit: "GB" },
                    { l: "Active users", u: 28, m: 50, c: "#22C55E" },
                  ].map((u) => {
                    const pct = (u.u / u.m) * 100;
                    return (
                      <div key={u.l}>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-[#374151] font-medium">{u.l}</span>
                          <span className="text-[#6B7280] num">
                            {u.u.toLocaleString()}
                            {u.unit ? ` ${u.unit}` : ""} /{" "}
                            {u.m.toLocaleString()}
                            {u.unit ? ` ${u.unit}` : ""}
                          </span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{ width: `${pct}%`, background: u.c }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </CardBody>
              </Card>
            </>
          )}

          {tab === "ai" && (
            <Card>
              <CardHeader
                title="AI Configuration"
                description="Fine-tune your AI assistant"
              />
              <CardBody className="space-y-5">
                <div>
                  <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                    AI Model
                  </label>
                  <Select className="w-full" defaultValue="cf-gpt-4">
                    <option value="cf-gpt-4">CF-GPT 4 (Recommended)</option>
                    <option value="cf-gpt-3">CF-GPT 3.5 (Faster)</option>
                    <option value="cf-gpt-expert">
                      CF-GPT Expert (Procurement specialization)
                    </option>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#374151] mb-1.5 block">
                    Default response style
                  </label>
                  <Select className="w-full" defaultValue="concise">
                    <option value="concise">Concise & actionable</option>
                    <option value="detailed">Detailed & thorough</option>
                    <option value="executive">Executive summary</option>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#374151] mb-2 block">
                    Capabilities
                  </label>
                  <div className="space-y-2">
                    {[
                      { l: "Generate BOQs from natural language", d: true },
                      { l: "Draft RFQs and supplier emails", d: true },
                      { l: "Predict project delays using historical data", d: true },
                      { l: "Summarize meeting transcripts", d: true },
                      { l: "Recommend suppliers based on context", d: true },
                      { l: "Auto-categorize inventory items", d: false },
                      { l: "Generate executive presentations", d: true },
                    ].map((c, i) => (
                      <div key={i} className="flex items-center justify-between py-1.5">
                        <span className="text-sm text-[#111827]">{c.l}</span>
                        <button
                          className={`relative w-9 h-5 rounded-full transition-colors ${
                            c.d ? "bg-[#1E3A8A]" : "bg-slate-200"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                              c.d ? "translate-x-[18px]" : "translate-x-0.5"
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-[#E5E7EB]">
                  <Button
                    variant="primary"
                    onClick={() => push("AI settings saved", "New model will apply to next query", "success")}
                  >
                    Save AI preferences
                  </Button>
                </div>
              </CardBody>
            </Card>
          )}

          {tab === "security" && (
            <Card>
              <CardHeader title="Security" description="Authentication and access control" />
              <CardBody className="space-y-4">
                {[
                  {
                    icon: KeyRound,
                    l: "Two-factor authentication",
                    d: "Add an extra layer of security",
                    s: "Enabled",
                  },
                  {
                    icon: Lock,
                    l: "Password",
                    d: "Last changed 42 days ago",
                    s: "Change",
                  },
                  {
                    icon: Globe,
                    l: "Active sessions",
                    d: "3 devices currently logged in",
                    s: "Manage",
                  },
                  {
                    icon: Trash2,
                    l: "Delete account",
                    d: "Permanently delete your ConstructFlow account",
                    s: "Delete",
                    danger: true,
                  },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 border border-[#E5E7EB] rounded-md"
                    >
                      <div
                        className={`w-9 h-9 rounded-md flex items-center justify-center ${
                          item.danger
                            ? "bg-[#FEF2F2] text-[#DC2626]"
                            : "bg-[#EEF2FF] text-[#1E3A8A]"
                        }`}
                      >
                        <Icon size={15} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-[#111827]">
                          {item.l}
                        </div>
                        <div className="text-[11px] text-[#6B7280]">{item.d}</div>
                      </div>
                      <Button
                        variant={item.danger ? "danger" : "secondary"}
                        size="sm"
                      >
                        {item.s}
                      </Button>
                    </div>
                  );
                })}
              </CardBody>
            </Card>
          )}

          {(tab === "notifications" || tab === "integrations") && (
            <Card>
              <CardHeader
                title={tab === "notifications" ? "Notification Channels" : "Integrations"}
                description={
                  tab === "notifications"
                    ? "How you'd like to be notified"
                    : "Connect ConstructFlow with your other tools"
                }
              />
              <CardBody>
                {tab === "notifications" ? (
                  <div className="space-y-3">
                    {[
                      { c: "In-app", e: true, d: "Always receive in-app notifications" },
                      { c: "Email", e: true, d: "l.hassan@cf-ai.com" },
                      { c: "Push notifications", e: true, d: "Browser & mobile push" },
                      { c: "SMS", e: false, d: "For critical alerts only (+971 50 123 4567)" },
                      { c: "Slack", e: true, d: "#procurement channel" },
                      { c: "Microsoft Teams", e: false, d: "Not connected" },
                    ].map((n, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border border-[#E5E7EB] rounded-md">
                        <div>
                          <div className="text-sm font-medium text-[#111827]">{n.c}</div>
                          <div className="text-[11px] text-[#6B7280]">{n.d}</div>
                        </div>
                        <button
                          className={`relative w-9 h-5 rounded-full transition-colors ${
                            n.e ? "bg-[#1E3A8A]" : "bg-slate-200"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                              n.e ? "translate-x-[18px]" : "translate-x-0.5"
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { n: "Procore", c: true, d: "Project management" },
                      { n: "Sage", c: true, d: "Accounting" },
                      { n: "AutoCAD", c: true, d: "Design files" },
                      { n: "Microsoft Project", c: false, d: "Scheduling" },
                      { n: "DocuSign", c: true, d: "E-signatures" },
                      { n: "QuickBooks", c: false, d: "Accounting" },
                      { n: "Slack", c: true, d: "Communication" },
                      { n: "Google Drive", c: true, d: "Storage" },
                    ].map((i, idx) => (
                      <div
                        key={idx}
                        className="border border-[#E5E7EB] rounded-md p-3 flex items-center gap-3"
                      >
                        <div className="w-9 h-9 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center font-semibold text-xs">
                          {i.n[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-[#111827]">
                            {i.n}
                          </div>
                          <div className="text-[10px] text-[#6B7280]">{i.d}</div>
                        </div>
                        {i.c ? (
                          <Badge variant="success">Connected</Badge>
                        ) : (
                          <Button variant="secondary" size="sm">
                            Connect
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </Shell>
  );
}
