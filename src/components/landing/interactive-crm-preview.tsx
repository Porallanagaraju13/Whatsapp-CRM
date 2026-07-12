"use client";

import { useState } from "react";
import {
  MessageSquare,
  Kanban,
  Bot,
  Workflow,
  Sparkles,
  Send,
  CheckCheck,
  CheckCircle2,
} from "lucide-react";

type PreviewTab = "inbox" | "pipeline" | "ai" | "automations";

export function InteractiveCrmPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("inbox");
  const [aiDraftSent, setAiDraftSent] = useState(false);
  const [selectedDealId, setSelectedDealId] = useState<string>("deal-1");
  const [testQueryInput, setTestQueryInput] = useState(
    "Does your self-hosted license allow unlimited agent seats?",
  );
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleRunAiTest = () => {
    setIsSimulating(true);
    setTestResponse(null);
    setTimeout(() => {
      setIsSimulating(false);
      setTestResponse(
        "Yes! Because connectcrm is 100% self-hosted on your own Supabase & Node.js instance, there are zero per-seat SaaS fees. You can invite unlimited teammates.",
      );
    }, 600);
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl rounded-2xl border border-border/80 bg-card/80 p-2 shadow-2xl backdrop-blur-xl sm:p-4 md:rounded-3xl">
      {/* Decorative top window bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3 px-2 sm:px-4">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="size-3 rounded-full bg-rose-500/80" />
            <div className="size-3 rounded-full bg-amber-500/80" />
            <div className="size-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="ml-2 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-xs font-mono text-muted-foreground">
            connectcrm.local/dashboard
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-500">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            WhatsApp Official API Connected
          </span>
        </div>
      </div>

      {/* Interactive Tabs Bar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-border/60 py-2 sm:gap-2 sm:px-2">
        <button
          type="button"
          onClick={() => setActiveTab("inbox")}
          className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
            activeTab === "inbox"
              ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
              : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
          }`}
        >
          <MessageSquare className="size-4" />
          <span>Shared Inbox & AI Reply</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("pipeline")}
          className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
            activeTab === "pipeline"
              ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
              : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
          }`}
        >
          <Kanban className="size-4" />
          <span>Visual Sales Kanban</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("ai")}
          className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
            activeTab === "ai"
              ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
              : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
          }`}
        >
          <Bot className="size-4" />
          <span>AI Agent & RAG Knowledge</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("automations")}
          className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
            activeTab === "automations"
              ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
              : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
          }`}
        >
          <Workflow className="size-4" />
          <span>No-Code Flow Builder</span>
        </button>
      </div>

      {/* Tab Content Panels */}
      <div className="p-3 sm:p-5">
        {activeTab === "inbox" && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Conversation sidebar simulated */}
            <div className="hidden rounded-2xl border border-border/70 bg-card-2/60 p-3 lg:col-span-4 lg:block">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Active Chats (3)
                </span>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  Live
                </span>
              </div>
              <div className="space-y-2">
                <div className="cursor-pointer rounded-xl border border-primary/40 bg-primary/10 p-3 shadow-sm transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">
                      Sarah Jenkins
                    </span>
                    <span className="text-xs text-muted-foreground">12:42</span>
                  </div>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    Can we host connectcrm on our own AWS cluster?
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="rounded bg-primary/20 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                      Enterprise
                    </span>
                    <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-500">
                      High Intent
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-border/60 bg-card/60 p-3 opacity-75">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">
                      Marco Rossi
                    </span>
                    <span className="text-xs text-muted-foreground">11:15</span>
                  </div>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    Thanks! Broadcast campaign delivered perfectly.
                  </p>
                </div>

                <div className="rounded-xl border border-border/60 bg-card/60 p-3 opacity-75">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">
                      Elena Rostova
                    </span>
                    <span className="text-xs text-muted-foreground">09:30</span>
                  </div>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    Could we get a demo for 15 sales agents?
                  </p>
                </div>
              </div>
            </div>

            {/* Chat Thread */}
            <div className="flex flex-col justify-between rounded-2xl border border-border/70 bg-background/90 p-4 lg:col-span-8">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-primary/15 font-semibold text-primary">
                    SJ
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground">
                        Sarah Jenkins
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-500">
                        +1 (555) 019-2834
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Assigned to <strong className="text-foreground">Alex Rivera</strong> • Deal: $18,000/yr
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground">
                    Deal #842 Open
                  </span>
                </div>
              </div>

              {/* Message Stream */}
              <div className="my-4 space-y-3">
                <div className="flex flex-col items-start">
                  <div className="max-w-md rounded-2xl rounded-tl-none border border-border/60 bg-card p-3 text-sm text-foreground shadow-sm">
                    Hi Alex! We’re evaluating WhatsApp CRM platforms for our 25-person sales team. Can we host connectcrm on our own AWS or Hostinger server without paying per-seat SaaS licenses?
                  </div>
                  <span className="mt-1 text-[10px] text-muted-foreground">
                    12:42 PM • WhatsApp Inbound
                  </span>
                </div>

                {aiDraftSent ? (
                  <div className="flex flex-col items-end">
                    <div className="max-w-md rounded-2xl rounded-tr-none bg-primary p-3 text-sm text-primary-foreground shadow-md">
                      Hi Sarah! Exactly right — connectcrm is 100% self-hosted on your own Node.js & Supabase instance. There are zero per-seat SaaS licenses or monthly markup fees. You can invite your entire 25-person sales team immediately!
                    </div>
                    <span className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                      12:43 PM • Sent via WhatsApp <CheckCheck className="size-3 text-emerald-500" />
                    </span>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-primary/40 bg-primary/10 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                        <Sparkles className="size-3.5" />
                        AI Copilot Draft (RAG Match: FAQ #4 • 98% Confidence)
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        Auto-generated in 180ms
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-foreground">
                      Hi Sarah! Exactly right — connectcrm is 100% self-hosted on your own Node.js & Supabase instance. There are zero per-seat SaaS licenses or monthly markup fees. You can invite your entire 25-person sales team immediately!
                    </p>
                    <div className="mt-3 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setAiDraftSent(true)}
                        className="flex min-h-[36px] items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow transition hover:bg-primary-hover"
                      >
                        <Send className="size-3" />
                        Approve & Send Reply
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Simulated Input Bar */}
              <div className="flex items-center gap-2 border-t border-border/60 pt-3">
                <input
                  type="text"
                  readOnly
                  value={
                    aiDraftSent
                      ? "Reply sent to Sarah Jenkins..."
                      : "Type a WhatsApp message or press Approve AI Draft..."
                  }
                  className="flex-1 rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm text-muted-foreground focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setAiDraftSent(true)}
                  disabled={aiDraftSent}
                  className="flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "pipeline" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Enterprise Sales Pipeline
                </h3>
                <p className="text-xs text-muted-foreground">
                  Deals automatically sync stage, value, and WhatsApp chat history.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500">
                  Total Pipeline: $64,500
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {/* Column 1 */}
              <div className="rounded-2xl border border-border/70 bg-card-2/50 p-3">
                <div className="mb-3 flex items-center justify-between border-b border-border/50 pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Inbound Lead (2)
                  </span>
                  <span className="text-xs font-bold text-foreground">$24,000</span>
                </div>
                <div className="space-y-2">
                  <div
                    onClick={() => setSelectedDealId("deal-1")}
                    className={`cursor-pointer rounded-xl border p-3 transition-all ${
                      selectedDealId === "deal-1"
                        ? "border-primary bg-primary/10 shadow-md"
                        : "border-border/70 bg-card hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">
                        Apex Retail Group
                      </span>
                      <span className="text-xs font-bold text-emerald-500">
                        $18,000
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Contact: Sarah Jenkins
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>WhatsApp Active</span>
                      <span className="rounded bg-primary/15 px-1.5 py-0.5 text-primary">
                        High Intent
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card p-3 opacity-80">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">
                        Nordic Logistics
                      </span>
                      <span className="text-xs font-bold text-emerald-500">
                        $6,000
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Contact: Elena Rostova
                    </p>
                  </div>
                </div>
              </div>

              {/* Column 2 */}
              <div className="rounded-2xl border border-border/70 bg-card-2/50 p-3">
                <div className="mb-3 flex items-center justify-between border-b border-border/50 pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Demo Scheduled (1)
                  </span>
                  <span className="text-xs font-bold text-foreground">$15,500</span>
                </div>
                <div className="space-y-2">
                  <div className="rounded-xl border border-border/70 bg-card p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">
                        Veritas Health
                      </span>
                      <span className="text-xs font-bold text-emerald-500">
                        $15,500
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Contact: Dr. Alan Chen
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>Demo Tomorrow 2PM</span>
                      <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-500">
                        Pending
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 3 */}
              <div className="rounded-2xl border border-border/70 bg-card-2/50 p-3">
                <div className="mb-3 flex items-center justify-between border-b border-border/50 pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Closed Won (3)
                  </span>
                  <span className="text-xs font-bold text-emerald-500">$25,000</span>
                </div>
                <div className="space-y-2">
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">
                        Solaria Energy
                      </span>
                      <span className="text-xs font-bold text-emerald-500">
                        $12,000
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Self-Hosted License • Won yesterday
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "ai" && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-6">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Bring-Your-Own-Key AI & RAG Engine
                </h3>
                <p className="text-xs text-muted-foreground">
                  Your API keys remain encrypted in Postgres (AES-256-GCM). Zero markup fees.
                </p>
              </div>

              <div className="rounded-2xl border border-border/70 bg-card p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">
                    AI Provider
                  </span>
                  <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
                    OpenAI / Anthropic / Gemini / OpenRouter
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-border/60 pt-3">
                  <span className="text-sm font-medium text-foreground">
                    RAG Knowledge Base (pgvector)
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-500">
                    <CheckCircle2 className="size-3.5" />
                    24 Policy & Product Docs Indexed
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-border/60 pt-3">
                  <span className="text-sm font-medium text-foreground">
                    Auto-Reply Confidence Threshold
                  </span>
                  <span className="text-xs font-mono font-semibold text-foreground">
                    88%
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card p-4 md:col-span-6 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  Interactive Knowledge Base Retrieval Sandbox
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Test how your AI agent answers customer questions using your internal FAQs.
                </p>

                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    value={testQueryInput}
                    onChange={(e) => setTestQueryInput(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleRunAiTest}
                    disabled={isSimulating}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover disabled:opacity-50"
                  >
                    <Sparkles className="size-4" />
                    {isSimulating ? "Retrieving from pgvector..." : "Run AI Search & Answer"}
                  </button>
                </div>
              </div>

              {testResponse && (
                <div className="mt-4 rounded-xl border border-primary/40 bg-primary/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Bot className="size-3.5" />
                    RAG Answer (Matched: Self-Hosting License Terms)
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground">
                    {testResponse}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "automations" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Visual No-Code Automation Workflow
                </h3>
                <p className="text-xs text-muted-foreground">
                  Trigger actions instantly on incoming WhatsApp messages, keyword triggers, or new contacts.
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-500">
                Rule Active • Executed 1,420 times
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {/* Trigger Node */}
              <div className="relative rounded-2xl border border-primary/50 bg-card p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <span className="flex size-6 items-center justify-center rounded-full bg-primary/20 text-primary">
                    1
                  </span>
                  Trigger Node
                </div>
                <h4 className="mt-2 text-sm font-semibold text-foreground">
                  Inbound WhatsApp Message
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  When message text contains keywords:{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
                    pricing
                  </code>{" "}
                  or{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
                    demo
                  </code>
                </p>
              </div>

              {/* Condition Node */}
              <div className="relative rounded-2xl border border-amber-500/50 bg-card p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500">
                  <span className="flex size-6 items-center justify-center rounded-full bg-amber-500/20 text-amber-500">
                    2
                  </span>
                  Branch Condition
                </div>
                <h4 className="mt-2 text-sm font-semibold text-foreground">
                  Contact Tag Check
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  If contact has tag{" "}
                  <code className="rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-500">
                    Enterprise
                  </code>{" "}
                  → Route to Senior Sales Agent
                </p>
              </div>

              {/* Action Node */}
              <div className="relative rounded-2xl border border-emerald-500/50 bg-card p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-500">
                  <span className="flex size-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
                    3
                  </span>
                  Instant Action
                </div>
                <h4 className="mt-2 text-sm font-semibold text-foreground">
                  Send Template & Create Deal
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Send WhatsApp approved template{" "}
                  <code className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-500">
                    welcome_enterprise
                  </code>{" "}
                  & open pipeline deal
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
