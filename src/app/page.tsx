import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata: Metadata = {
  title: "connectcrm — Self-Hosted Autonomous WhatsApp CRM & AI Agent Stack",
  description:
    "Open-source & self-hostable WhatsApp CRM built with Next.js 16, Supabase, and PostgreSQL. Shared team inbox, Meta official API campaigns, BYOK RAG AI copilot, and zero per-seat SaaS taxes.",
};

export default function RootPage() {
  return <LandingPage />;
}
