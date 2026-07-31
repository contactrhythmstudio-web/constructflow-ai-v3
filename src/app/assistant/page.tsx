"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Send,
  Paperclip,
  Mic,
  Bot,
  User,
  TrendingUp,
  AlertTriangle,
  FileText,
  Calculator,
  Users,
  Truck,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Copy,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { Card, CardHeader, CardBody, Button, Badge } from "@/components/ui";
import { Shell } from "@/components/Shell";
import { aiInsights, meetings, formatCurrency } from "@/lib/data";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  actions?: { label: string; onClick?: () => void; variant?: "primary" | "secondary" }[];
  attachment?: { type: string; title: string; preview?: string };
}

const quickPrompts = [
  {
    icon: Calculator,
    title: "Estimate cost",
    description: "Generate BOQ for a 40-story residential tower",
    color: "#1E3A8A",
  },
  {
    icon: FileText,
    title: "Draft RFQ",
    description: "Create RFQ for HVAC equipment suppliers",
    color: "#F59E0B",
  },
  {
    icon: AlertTriangle,
    title: "Identify risks",
    description: "Analyze delay probability for active projects",
    color: "#DC2626",
  },
  {
    icon: Users,
    title: "Recommend suppliers",
    description: "Top 3 suppliers for structural steel in KSA",
    color: "#22C55E",
  },
  {
    icon: TrendingUp,
    title: "Forecast cash flow",
    description: "12-week cash flow prediction with anomalies",
    color: "#3B5BDB",
  },
  {
    icon: Truck,
    title: "Summarize meeting",
    description: "Extract decisions from last project review",
    color: "#7C3AED",
  },
];

export default function AIAssistantPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hi Layla 👋  I'm your ConstructFlow AI copilot. I can help you with BOQ generation, cost estimation, supplier recommendations, risk analysis, meeting summaries, and much more. What would you like to work on?",
      timestamp: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: Date.now(),
      role: "user",
      content: text,
      timestamp: "Just now",
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      let response: Message;
      if (text.toLowerCase().includes("boq") || text.toLowerCase().includes("bill")) {
        response = {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "I'll generate a detailed BOQ for a 40-story residential tower. Based on your previous projects (Marina Heights), I'm using these parameters: 412 units, 64 floors, 3-level underground parking. Here's a summary:",
          timestamp: "Just now",
          attachment: {
            type: "BOQ",
            title: "Tower BOQ — 40 Story Residential.xlsx",
            preview:
              "12 categories · 287 line items · $94.6M total value",
          },
          actions: [
            {
              label: "Open in BOQ Manager",
              variant: "primary",
              onClick: () => router.push("/boq"),
            },
            { label: "Export as Excel", variant: "secondary" },
          ],
        };
      } else if (text.toLowerCase().includes("rfq")) {
        response = {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "I've drafted an RFQ for HVAC equipment based on your project specifications. Sending to 4 pre-qualified suppliers:",
          timestamp: "Just now",
          attachment: {
            type: "RFQ",
            title: "RFQ-2025-0023 — HVAC Chillers 800kW",
            preview: "Deadline: 5 business days · Estimated value $2.36M",
          },
          actions: [
            {
              label: "Send to suppliers",
              variant: "primary",
            },
            { label: "Edit before sending", variant: "secondary" },
          ],
        };
      } else if (text.toLowerCase().includes("risk") || text.toLowerCase().includes("delay")) {
        response = {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "Based on 18 months of progress data, weather patterns, and sub-contractor throughput analysis, here's the risk assessment:",
          timestamp: "Just now",
          actions: [
            {
              label: "View detailed analysis",
              variant: "primary",
              onClick: () => router.push("/reports"),
            },
            { label: "Export PDF", variant: "secondary" },
          ],
        };
      } else if (text.toLowerCase().includes("supplier") || text.toLowerCase().includes("recommend")) {
        response = {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "Top 3 structural steel suppliers in KSA based on price, lead time, on-time delivery, and quality ratings:",
          timestamp: "Just now",
          actions: [
            {
              label: "Compare side-by-side",
              variant: "primary",
              onClick: () => router.push("/suppliers"),
            },
          ],
        };
      } else if (text.toLowerCase().includes("meeting") || text.toLowerCase().includes("summarize")) {
        response = {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "I've summarized the Riyadh Metro weekly review. Key items:",
          timestamp: "Just now",
          attachment: {
            type: "Summary",
            title: "Meeting Summary — Jan 28, 2025",
            preview:
              "4 attendees · 5 agenda items · 2 decisions made",
          },
          actions: [
            { label: "View full transcript", variant: "secondary" },
            { label: "Send to attendees", variant: "primary" },
          ],
        };
      } else if (text.toLowerCase().includes("cost") || text.toLowerCase().includes("estimate")) {
        response = {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "Based on current market rates and your historical data, the estimated cost for this project is $87.4M — within 3% of your initial estimate. Key drivers:",
          timestamp: "Just now",
          attachment: {
            type: "Estimate",
            title: "Cost Estimate — Detailed Breakdown",
            preview:
              "Materials 48% · Labor 27% · Equipment 12% · Other 13%",
          },
          actions: [
            {
              label: "View in Budget",
              variant: "primary",
              onClick: () => router.push("/budget"),
            },
            { label: "Save to project", variant: "secondary" },
          ],
        };
      } else {
        response = {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "I've analyzed your request. Based on current data, here are the key findings: 1) Three projects are trending over budget by an average of 2.4%, primarily in MEP categories. 2) A bulk procurement opportunity worth $284K exists across active projects. 3) Equipment redeployment could save $96K over the next 6 weeks. Would you like me to take any of these actions?",
          timestamp: "Just now",
          actions: [
            { label: "Create action plan", variant: "primary" },
            { label: "Show details", variant: "secondary" },
          ],
        };
      }
      setMessages((prev) => [...prev, response]);
      setThinking(false);
    }, 1200);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <Shell
      pageTitle="AI Assistant"
      breadcrumbs={[{ label: "Workspace" }, { label: "AI Assistant" }]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-200px)] min-h-[600px]">
        {/* Chat */}
        <div className="lg:col-span-3 flex flex-col bg-white border border-[#E5E7EB] rounded-lg overflow-hidden">
          <div className="px-5 py-3 border-b border-[#E5E7EB] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#1E3A8A] to-[#3B5BDB] flex items-center justify-center text-white">
                <Sparkles size={15} />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#111827]">
                  ConstructFlow AI
                </div>
                <div className="text-[11px] text-[#22C55E] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                  Online · Powered by CF-GPT v4
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw size={12} />}
              onClick={() =>
                setMessages([
                  {
                    id: 1,
                    role: "assistant",
                    content:
                      "Conversation cleared. What would you like to work on?",
                    timestamp: "Just now",
                  },
                ])
              }
            >
              New Chat
            </Button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-5 py-5 space-y-4"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 ${
                  m.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                    m.role === "assistant"
                      ? "bg-gradient-to-br from-[#1E3A8A] to-[#3B5BDB] text-white"
                      : "bg-[#F59E0B] text-white"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <Bot size={14} />
                  ) : (
                    <User size={14} />
                  )}
                </div>
                <div className={`max-w-[80%] ${m.role === "user" ? "items-end" : ""}`}>
                  <div
                    className={`rounded-lg px-4 py-2.5 text-sm ${
                      m.role === "assistant"
                        ? "bg-slate-50 text-[#111827] border border-[#E5E7EB]"
                        : "bg-[#1E3A8A] text-white"
                    }`}
                  >
                    {m.content}
                  </div>
                  {m.attachment && (
                    <div className="mt-2 border border-[#E5E7EB] rounded-md p-3 bg-white max-w-sm">
                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center shrink-0">
                          <FileText size={14} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium">
                            {m.attachment.type}
                          </div>
                          <div className="text-sm font-medium text-[#111827] truncate">
                            {m.attachment.title}
                          </div>
                          {m.attachment.preview && (
                            <div className="text-[11px] text-[#6B7280] mt-0.5">
                              {m.attachment.preview}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  {m.actions && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.actions.map((a, i) => (
                        <Button
                          key={i}
                          variant={a.variant || "secondary"}
                          size="sm"
                          onClick={a.onClick}
                        >
                          {a.label}
                        </Button>
                      ))}
                    </div>
                  )}
                  {m.role === "assistant" && (
                    <div className="mt-2 flex items-center gap-1 text-[#9CA3AF]">
                      <button className="hover:text-[#1E3A8A] p-1">
                        <Copy size={12} />
                      </button>
                      <button className="hover:text-[#22C55E] p-1">
                        <ThumbsUp size={12} />
                      </button>
                      <button className="hover:text-[#DC2626] p-1">
                        <ThumbsDown size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-md bg-gradient-to-br from-[#1E3A8A] to-[#3B5BDB] flex items-center justify-center text-white shrink-0">
                  <Bot size={14} />
                </div>
                <div className="bg-slate-50 border border-[#E5E7EB] rounded-lg px-4 py-3 flex items-center gap-2">
                  <span className="text-[10px] text-[#6B7280] font-medium">
                    AI is thinking
                  </span>
                  <div className="flex items-center gap-0.5">
                    <span className="w-1.5 h-1.5 bg-[#1E3A8A] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#1E3A8A] rounded-full animate-bounce" style={{ animationDelay: "120ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#1E3A8A] rounded-full animate-bounce" style={{ animationDelay: "240ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-[#E5E7EB] p-4">
            <div className="flex items-end gap-2 bg-slate-50 border border-[#E5E7EB] rounded-lg p-2 focus-within:ring-2 focus-within:ring-[#1E3A8A] focus-within:border-transparent">
              <button className="text-[#6B7280] hover:text-[#1E3A8A] p-1.5 rounded transition-colors">
                <Paperclip size={15} />
              </button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask anything — generate a BOQ, draft an RFQ, analyze risk, summarize meetings…"
                rows={1}
                className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] resize-none focus:outline-none max-h-32"
              />
              <button className="text-[#6B7280] hover:text-[#1E3A8A] p-1.5 rounded transition-colors">
                <Mic size={15} />
              </button>
              <button
                onClick={() => send(input)}
                disabled={!input.trim()}
                className="bg-[#1E3A8A] hover:bg-[#1E40AF] text-white p-1.5 rounded disabled:opacity-40 transition-colors"
              >
                <Send size={14} />
              </button>
            </div>
            <div className="mt-2 text-[10px] text-[#6B7280] flex items-center justify-between">
              <span>
                ConstructFlow AI can make mistakes. Verify critical decisions.
              </span>
              <span className="num">2,840 / 5,000 queries</span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 overflow-y-auto">
          <Card>
            <CardHeader title="Quick Prompts" description="Get started instantly" />
            <div className="p-3 space-y-1">
              {quickPrompts.map((q) => {
                const Icon = q.icon;
                return (
                  <button
                    key={q.title}
                    onClick={() => send(q.description)}
                    className="w-full text-left p-2.5 rounded-md hover:bg-slate-50 transition-colors group flex items-start gap-2.5"
                  >
                    <div
                      className="w-7 h-7 rounded-md flex items-center justify-center text-white shrink-0"
                      style={{ background: q.color }}
                    >
                      <Icon size={12} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-[#111827]">
                        {q.title}
                      </div>
                      <div className="text-[10px] text-[#6B7280] line-clamp-1">
                        {q.description}
                      </div>
                    </div>
                    <ChevronRight
                      size={12}
                      className="text-[#9CA3AF] mt-1 group-hover:text-[#1E3A8A] group-hover:translate-x-0.5 transition-all shrink-0"
                    />
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <CardHeader
              title={
                <div className="flex items-center gap-2">
                  <Lightbulb size={13} className="text-[#F59E0B]" />
                  <span>Recent Insights</span>
                </div>
              }
            />
            <div className="divide-y divide-[#E5E7EB]">
              {aiInsights.slice(0, 3).map((i) => (
                <div key={i.id} className="p-3">
                  <Badge
                    variant={
                      i.category === "risk"
                        ? "danger"
                        : i.category === "opportunity"
                        ? "success"
                        : "primary"
                    }
                    className="mb-1.5"
                  >
                    {i.category}
                  </Badge>
                  <h5 className="text-xs font-semibold text-[#111827] leading-snug line-clamp-2">
                    {i.title}
                  </h5>
                  <div className="text-[10px] text-[#6B7280] mt-1 num">
                    {i.impact}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Shell>
  );
}
