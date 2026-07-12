"use client";

import { useState } from "react";
import {
  Calculator,
  Server,
  Clock,
  ArrowRight,
  Zap,
} from "lucide-react";
import Link from "next/link";

export function RoiCalculator() {
  const [agents, setAgents] = useState<number>(15);
  const [conversations, setConversations] = useState<number>(5000);
  const [saasCostPerAgent, setSaasCostPerAgent] = useState<number>(79);

  // Calculations
  const annualSaasCost = agents * saasCostPerAgent * 12;
  const annualSelfHostCost = 240; // $20/month VPS/Supabase hosting
  const annualSavings = Math.max(0, annualSaasCost - annualSelfHostCost);
  const percentageSaved = Math.round((annualSavings / Math.max(1, annualSaasCost)) * 100);

  // Time saved estimation: ~4.2 hours saved per agent per week via AI auto-drafts & rules
  const annualHoursSaved = Math.round(agents * 4.2 * 52);

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      {/* Background glow accent */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
            <Calculator className="size-3.5" />
            Interactive ROI & TCO Calculator
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Calculate Your Annual Savings with Self-Hosted connectcrm
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            SaaS CRMs charge per-seat fees that punish your team for growing. Compare your current spend with a self-hosted, zero per-seat connectcrm deployment.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls Panel */}
          <div className="rounded-3xl border border-border/80 bg-card/80 p-6 shadow-xl backdrop-blur-xl lg:col-span-6 sm:p-8">
            <h3 className="text-lg font-bold text-foreground">
              Configure Your Team Scale
            </h3>
            <p className="text-xs text-muted-foreground">
              Adjust the sliders to see how much your organization saves immediately.
            </p>

            <div className="mt-8 space-y-6">
              {/* Slider 1: Agents */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground">
                    Number of Team Agents / Seats
                  </label>
                  <span className="rounded-lg bg-primary/15 px-2.5 py-1 text-sm font-bold text-primary">
                    {agents} {agents === 1 ? "Agent" : "Agents"}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={100}
                  value={agents}
                  onChange={(e) => setAgents(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-muted accent-primary"
                />
                <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
                  <span>1 seat</span>
                  <span>25 seats</span>
                  <span>50 seats</span>
                  <span>100 seats</span>
                </div>
              </div>

              {/* Slider 2: Monthly Conversations */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground">
                    Monthly WhatsApp Conversations
                  </label>
                  <span className="rounded-lg bg-muted px-2.5 py-1 text-sm font-bold text-foreground">
                    {conversations.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={50000}
                  step={500}
                  value={conversations}
                  onChange={(e) => setConversations(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-muted accent-primary"
                />
                <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
                  <span>500</span>
                  <span>10,000</span>
                  <span>25,000</span>
                  <span>50,000+</span>
                </div>
              </div>

              {/* Selector 3: Current SaaS tier */}
              <div>
                <label className="text-sm font-semibold text-foreground">
                  Typical SaaS CRM Seat Price
                </label>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { label: "Basic SaaS", price: 49 },
                    { label: "Pro SaaS", price: 79 },
                    { label: "Enterprise", price: 99 },
                  ].map((tier) => (
                    <button
                      key={tier.price}
                      type="button"
                      onClick={() => setSaasCostPerAgent(tier.price)}
                      className={`flex flex-col items-center justify-center rounded-xl border p-3 transition-all ${
                        saasCostPerAgent === tier.price
                          ? "border-primary bg-primary/10 text-primary shadow-sm"
                          : "border-border bg-card text-muted-foreground hover:border-border/80 hover:text-foreground"
                      }`}
                    >
                      <span className="text-xs font-medium">{tier.label}</span>
                      <span className="mt-0.5 text-base font-bold text-foreground">
                        ${tier.price}/mo
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-border/60 bg-muted/40 p-4">
              <div className="flex items-start gap-3">
                <Server className="mt-0.5 size-5 shrink-0 text-primary" />
                <div className="text-xs text-muted-foreground">
                  <strong className="text-foreground">Self-Hosted Infrastructure:</strong> connectcrm runs efficiently on your own Supabase project + a $20/month VPS (AWS, Hetzner, DigitalOcean, or Coolify). Zero per-agent seat tax.
                </div>
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-primary/40 bg-gradient-to-br from-card via-card to-primary/10 p-6 shadow-2xl lg:col-span-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Total Cost & Efficiency Breakdown
                </span>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
                  Save {percentageSaved}% Annually
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border/60 bg-card/60 p-4">
                  <span className="text-xs font-medium text-muted-foreground">
                    SaaS Annual Cost ({agents} seats)
                  </span>
                  <div className="mt-1 text-2xl font-extrabold text-foreground line-through opacity-70">
                    ${annualSaasCost.toLocaleString()}
                  </div>
                  <span className="mt-1 block text-[11px] text-muted-foreground">
                    At ${saasCostPerAgent}/agent/month
                  </span>
                </div>

                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                  <span className="text-xs font-semibold text-emerald-500">
                    connectcrm Self-Hosted Annual
                  </span>
                  <div className="mt-1 text-2xl font-extrabold text-foreground">
                    ${annualSelfHostCost.toLocaleString()}
                  </div>
                  <span className="mt-1 block text-[11px] text-emerald-500">
                    Unlimited Seats Included
                  </span>
                </div>
              </div>

              {/* Big annual savings highlight */}
              <div className="mt-6 rounded-2xl border border-primary/50 bg-primary/15 p-5 text-center sm:p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Your Net Annual Cash Savings
                </span>
                <div className="mt-2 text-4xl font-black tracking-tight text-foreground sm:text-5xl">
                  +${annualSavings.toLocaleString()}
                  <span className="text-xl font-bold text-primary">/yr</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Reinvest your capital into marketing, inventory, or hiring rather than SaaS seat licenses.
                </p>
              </div>

              {/* Productivity gains */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/60 p-3.5">
                  <Clock className="size-5 text-primary" />
                  <div>
                    <div className="text-sm font-bold text-foreground">
                      {annualHoursSaved.toLocaleString()} hrs
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Saved / yr with AI replies
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/60 p-3.5">
                  <Zap className="size-5 text-amber-500" />
                  <div>
                    <div className="text-sm font-bold text-foreground">
                      100% Data Ownership
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Your own Postgres DB
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-muted-foreground text-center sm:text-left">
                Ready to deploy your self-hosted instance?
              </div>
              <Link
                href="/dashboard"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:bg-primary-hover sm:w-auto"
              >
                <span>Launch Interactive Demo</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
