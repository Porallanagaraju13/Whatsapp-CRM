"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Server,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { InteractiveCrmPreview } from "./interactive-crm-preview";
import { BentoFeatures } from "./bento-features";
import { RoiCalculator } from "./roi-calculator";

const FAQS = [
  {
    q: "Why choose a self-hosted WhatsApp CRM instead of SaaS?",
    a: "SaaS CRMs charge recurring per-agent seat licenses ($49–$99/month per person) that penalize your team for growing. Plus, your sensitive customer WhatsApp conversations are stored on third-party cloud servers. With self-hosted connectcrm, you pay $0 per seat, invite unlimited agents, and maintain 100% data residency inside your own PostgreSQL database.",
  },
  {
    q: "How difficult is it to deploy connectcrm on my own server?",
    a: "Deploying takes less than 5 minutes. You can deploy using Docker Compose on any Linux VPS ($10–$20/month on AWS, Hetzner, or DigitalOcean), or connect it to your existing Supabase project. We provide a pre-built Docker container and environment template.",
  },
  {
    q: "How does the Bring-Your-Own-Key (BYOK) AI Assistant work?",
    a: "Instead of paying marked-up AI credits to a SaaS provider, you input your own OpenAI, Anthropic (Claude), Google Gemini, or OpenRouter API key directly into your encrypted Postgres table. The AI indexes your FAQs and documentation in pgvector to draft accurate replies or auto-respond when confidence exceeds your threshold.",
  },
  {
    q: "Does connectcrm support the Meta WhatsApp Official Cloud API?",
    a: "Yes! connectcrm integrates natively with Meta's official WhatsApp Business Cloud API webhooks. You get official green-badge support, approved template messaging, interactive buttons, list messages, and reliable media handling.",
  },
  {
    q: "Can multiple agents collaborate on the same WhatsApp number?",
    a: "Absolutely. connectcrm provides a real-time shared team inbox with live typing indicators, conversation assignments, internal team notes, and collision prevention so two agents never reply to the same customer simultaneously.",
  },
];

export function LandingPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Top Header / Nav */}
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/25">
              <MessageSquare className="size-5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-black tracking-tight text-foreground">
                connectcrm
              </span>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                Self-Hosted 2.0
              </span>
            </div>
          </Link>

          {/* Navigation links */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition hover:text-foreground">
              Features
            </a>
            <a href="#roi-calculator" className="transition hover:text-foreground">
              ROI Calculator
            </a>
            <a href="#architecture" className="transition hover:text-foreground">
              Self-Host Stack
            </a>
            <a href="#faq" className="transition hover:text-foreground">
              FAQ
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ModeToggle className="rounded-xl border border-border/70 bg-card/80 shadow-sm" />

            {/* Launch CTA */}
            <Link
              href="/dashboard"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:bg-primary-hover"
            >
              <span>Dashboard Demo</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24">
        {/* Glow Effects */}
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-full max-w-6xl -translate-x-1/2 rounded-full bg-gradient-to-b from-primary/15 via-primary/5 to-transparent blur-[120px]" />

        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
            <Sparkles className="size-3.5 animate-spin" />
            <span>Open-Source & Self-Hostable WhatsApp CRM</span>
          </div>

          {/* Headline */}
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Autonomous WhatsApp Sales & Support.{" "}
            <span className="bg-gradient-to-r from-primary via-primary/80 to-emerald-500 bg-clip-text text-transparent">
              100% On Your Server.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-xl">
            Stop paying $79/month per agent seat. Own your data with a self-hosted shared inbox, Kanban sales pipeline, Meta official broadcast campaigns, and Bring-Your-Own-Key AI agent powered by PostgreSQL & pgvector.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/dashboard"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-3.5 text-base font-bold text-primary-foreground shadow-xl shadow-primary/30 transition hover:bg-primary-hover sm:w-auto"
            >
              <span>Launch Live Interactive CRM</span>
              <ArrowRight className="size-5" />
            </Link>

            <a
              href="#roi-calculator"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card px-8 py-3.5 text-base font-semibold text-foreground shadow-sm transition hover:bg-muted sm:w-auto"
            >
              <span>Calculate Your Annual Savings</span>
            </a>
          </div>

          {/* Proof Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-muted-foreground sm:gap-8">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-500" />
              Zero Per-Agent Seat Taxes
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-500" />
              BYOK OpenAI, Anthropic, Gemini & OpenRouter
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-500" />
              Meta WhatsApp Official Cloud API
            </span>
          </div>
        </div>

        {/* Interactive Showcase Preview */}
        <div className="mt-12 px-2 sm:mt-16 sm:px-6">
          <InteractiveCrmPreview />
        </div>
      </section>

      {/* Bento Grid Features */}
      <div id="features">
        <BentoFeatures />
      </div>

      {/* Architecture & Stack Section */}
      <section id="architecture" className="relative border-y border-border/70 bg-card/40 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
              <Server className="size-3.5" />
              Infrastructure & Security
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Why Self-Hosted Beats Proprietary SaaS Every Time
            </h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              Compare architectural sovereignty, data privacy, and total cost of ownership.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* SaaS Comparison Card */}
            <div className="rounded-3xl border border-border/80 bg-card/60 p-6 sm:p-8 opacity-80">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Typical Proprietary SaaS CRM
                </span>
                <span className="rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-500">
                  Vendor Silo
                </span>
              </div>

              <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rose-500/10 font-bold text-rose-500">
                    ✕
                  </span>
                  <span>
                    <strong className="text-foreground">Per-Agent Seat Tax:</strong> $49–$99/month for every customer support or sales representative.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rose-500/10 font-bold text-rose-500">
                    ✕
                  </span>
                  <span>
                    <strong className="text-foreground">Third-Party Cloud Storage:</strong> Customer WhatsApp records & PII hosted on external SaaS databases.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rose-500/10 font-bold text-rose-500">
                    ✕
                  </span>
                  <span>
                    <strong className="text-foreground">Marked-Up AI Credits:</strong> Paying 3x–10x markup on LLM tokens with no visibility into model prompts.
                  </span>
                </li>
              </ul>
            </div>

            {/* connectcrm Self-Hosted Card */}
            <div className="rounded-3xl border border-primary bg-gradient-to-br from-card via-card to-primary/10 p-6 shadow-xl sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-wider text-primary">
                  Self-Hosted connectcrm 2.0
                </span>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
                  100% Sovereignty
                </span>
              </div>

              <ul className="mt-6 space-y-4 text-sm text-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                  <span>
                    <strong>Unlimited Team Seats ($0/seat):</strong> Invite your entire organization without worrying about software licensing bills.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                  <span>
                    <strong>Your Supabase & PostgreSQL DB:</strong> Direct SQL access, Row-Level Security, and zero external data lock-in.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                  <span>
                    <strong>BYOK AI with pgvector RAG:</strong> Use your direct OpenAI, Anthropic, Gemini, or OpenRouter API key at cost with encrypted Postgres storage.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <div id="roi-calculator">
        <RoiCalculator />
      </div>

      {/* Interactive FAQ Section */}
      <section id="faq" className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Everything you need to know about deploying and operating your self-hosted WhatsApp CRM.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-border/70 bg-card/80 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex min-h-[52px] w-full items-center justify-between p-5 text-left font-semibold text-foreground"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-muted-foreground transition-transform ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/70 bg-card/60 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <MessageSquare className="size-4" />
              </div>
              <span className="text-base font-bold text-foreground">connectcrm</span>
              <span className="text-xs text-muted-foreground">
                — Open & Self-Hostable WhatsApp CRM
              </span>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/dashboard" className="transition hover:text-foreground">
                Dashboard Demo
              </Link>
              <a href="#features" className="transition hover:text-foreground">
                Features
              </a>
              <a href="#roi-calculator" className="transition hover:text-foreground">
                TCO Calculator
              </a>
            </div>
          </div>
          <div className="mt-8 border-t border-border/40 pt-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} connectcrm. Engineered with Next.js 16, Supabase, and Tailwind CSS.
          </div>
        </div>
      </footer>
    </div>
  );
}
