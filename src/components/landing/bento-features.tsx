"use client";

import {
  Database,
  Bot,
  Workflow,
  Send,
  Users,
  ShieldCheck,
  Layers,
  CheckCircle2,
  Lock,
  Sparkles,
  Zap,
} from "lucide-react";

export function BentoFeatures() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <Layers className="size-3.5" />
            Engineered for Modern Enterprise & Privacy
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Everything You Need to Dominate WhatsApp Sales & Support
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Built on robust open-source primitives. No closed proprietary silos, no surprise per-agent pricing, and 100% data residency inside your own PostgreSQL database.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Card 1 (Large 8 col): Self-Hosted Supabase + Postgres */}
          <div className="group relative overflow-hidden rounded-3xl border border-border/80 bg-card/80 p-6 shadow-xl backdrop-blur-xl transition-all hover:border-primary/50 md:col-span-8 sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-10 size-64 rounded-full bg-primary/10 blur-3xl transition-all group-hover:bg-primary/20" />

            <div className="flex items-center justify-between">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <Database className="size-6" />
              </div>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                100% Self-Hostable
              </span>
            </div>

            <h3 className="mt-6 text-2xl font-bold text-foreground">
              Supabase + PostgreSQL + Realtime WebSockets
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Own your data completely. connectcrm runs on top of your self-hosted or managed Supabase Postgres instance with Row-Level Security (RLS) policies, pgvector embeddings, and real-time WebSocket subscriptions.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border/60 bg-muted/40 p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <Lock className="size-3.5 text-primary" />
                  Zero Vendor Lock-in
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Full SQL access to your contacts, messages, and analytics tables.
                </p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-muted/40 p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <ShieldCheck className="size-3.5 text-emerald-500" />
                  SOC2 & GDPR Ready
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Data stays inside your own private VPC or chosen cloud region.
                </p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-muted/40 p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <Zap className="size-3.5 text-amber-500" />
                  Sub-50ms Realtime
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Instant message delivery & live agent collision indicators.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 (4 col): BYOK AI Agent & RAG */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card/80 p-6 shadow-xl backdrop-blur-xl transition-all hover:border-primary/50 md:col-span-4 sm:p-8">
            <div>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500">
                <Bot className="size-6" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-foreground">
                Bring-Your-Own-Key AI & RAG Copilot
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Plug in your OpenAI, Anthropic, Google Gemini, or OpenRouter API key. Index your PDFs, FAQs, and product catalogs in pgvector for autonomous customer support.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-500">
                <Sparkles className="size-3.5" />
                98% Answer Accuracy
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                AI drafts suggested replies for human review or auto-responds when confidence exceeds your threshold.
              </p>
            </div>
          </div>

          {/* Card 3 (4 col): Visual Automation Builder */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card/80 p-6 shadow-xl backdrop-blur-xl transition-all hover:border-primary/50 md:col-span-4 sm:p-8">
            <div>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
                <Workflow className="size-6" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-foreground">
                Visual No-Code Flow Builder
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Create multi-condition branching logic for keyword triggers, SLA routing, auto-tagging, and lead qualification without writing code.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-emerald-500">
              <CheckCircle2 className="size-4" />
              <span>Unlimited active automation rules</span>
            </div>
          </div>

          {/* Card 4 (4 col): Broadcasts & WhatsApp Official Templates */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card/80 p-6 shadow-xl backdrop-blur-xl transition-all hover:border-primary/50 md:col-span-4 sm:p-8">
            <div>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
                <Send className="size-6" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-foreground">
                Meta Official Broadcast Campaigns
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Send bulk approved WhatsApp Business templates with dynamic variable personalization (<code>{"{{name}}"}</code>, <code>{"{{company}}"}</code>) and real-time delivery stats.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-rose-500">
              <CheckCircle2 className="size-4" />
              <span>Full read/delivered status tracking</span>
            </div>
          </div>

          {/* Card 5 (4 col): Shared Team Inbox & Collision Prevention */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card/80 p-6 shadow-xl backdrop-blur-xl transition-all hover:border-primary/50 md:col-span-4 sm:p-8">
            <div>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <Users className="size-6" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-foreground">
                Collaborative Shared Team Inbox
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Assign conversations to specific teammates, write internal team notes, and prevent embarrassing double-replies with live agent collision alerts.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-primary">
              <CheckCircle2 className="size-4" />
              <span>Unlimited team members & roles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
