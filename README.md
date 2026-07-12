<div align="center">
  <img src="https://img.shields.io/badge/Connect_CRM-4F46E5?style=for-the-badge&logo=react&logoColor=white" alt="Connect CRM" />
  <h1>🚀 Connect CRM — The Ultimate WhatsApp® Template</h1>
  <p>
    <strong>A powerful, self-hostable CRM template for WhatsApp®</strong><br>
    Shared inbox, contacts management, sales pipelines, broadcasts, and no-code automations.<br>
    <em>Fork it, brand it, host it.</em>
  </p>

  <p>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-violet.svg?style=flat-square" alt="License: MIT"></a>
    <a href="https://github.com/Porallanagaraju13/Whatsapp-CRM/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Porallanagaraju13/Whatsapp-CRM/ci.yml?style=flat-square" alt="CI Status"></a>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs" alt="Next.js 16"></a>
    <a href="https://supabase.com"><img src="https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ecf8e?style=flat-square&logo=supabase" alt="Supabase"></a>
  </p>

  <a href="https://www.hostinger.com/web-apps-hosting">
    <img src="./.github/assets/hostinger-deploy.png" alt="Deploy to Hostinger" width="800" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
  </a>
</div>

---

## ✨ Features Out of the Box

🔥 **Shared Inbox on WhatsApp Business API**  
Multiple agents working one number, per-conversation assignment, real-time status updates, and internal notes.

👥 **Smart Contact Management**  
Contacts, custom tags, custom fields, CSV import, and automatic deduplication.

📊 **Visual Sales Pipelines**  
Kanban-style pipelines with deals directly linked to active WhatsApp conversations.

📢 **Powerful Broadcasts**  
Meta-approved message templates, delivery & read tracking, and per-recipient dynamic variables.

⚡ **No-Code Automations**  
Trigger on inbound messages, new contacts, keywords, or schedule. Features conditional branches, waits, tagging, and webhooks in a visual builder!

🤖 **AI Reply Assistant**  
Bring your own OpenAI or Anthropic key (stored securely; your data stays yours). One-click AI-drafted replies, optional auto-reply bot with human handoff, and an integrated **Knowledge Base** powered by hybrid retrieval (Postgres full-text + pgvector).

📈 **Real-Time Analytics Dashboard**  
Monitor response times, daily message volume, pipeline value, and a cross-module activity feed.

🏢 **Team & Account Management**  
Invite teammates, role-based access (Owner, Admin, Agent, Viewer), email/password auth, avatars, and global sign-out.

🔌 **Public REST API & MCP Server**  
Build custom integrations with scoped API keys (`/api/v1`). Drive your CRM directly from AI assistants (Claude, Cursor) via the [Model Context Protocol](https://modelcontextprotocol.io).

---

## 🛠️ The Tech Stack

This template is built on a **modern, boring-on-purpose** stack, meaning the learning curve is incredibly short:

- **Frontend/Backend:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, Radix UI primitives
- **Database & Auth:** Supabase (Postgres + Auth + Storage + Row-Level Security)
- **Integration:** Official Meta Cloud API (WhatsApp Business)

---

## 🚀 Quick Start

Get your own instance running locally in just a few minutes:

```bash
# Clone your fork of the repository
git clone https://github.com/Porallanagaraju13/Whatsapp-CRM.git
cd Whatsapp-CRM

# Install dependencies
npm install

# Setup environment variables (fill in Supabase + Meta credentials)
cp .env.local.example .env.local

# Run the development server
npm run dev
```

Open <http://localhost:3000>. You'll be redirected to `/login` (or `/dashboard` if already signed in).

---

## 🌍 Why Fork This Template?

Connect CRM is a **template**, not a SaaS product. By forking it, you get:

- **100% Data Ownership** — Your code, your Supabase project, your domain, and your data. No lock-in, no per-seat pricing.
- **Endless Customization** — Add new fields, remove modules you don't need, or completely redesign the UI to match your brand.
- **Enterprise-Grade Security** — Token encryption (AES-256-GCM), Row Level Security (RLS) on all tables, HMAC-verified webhooks, strict CSP, and rate limiting out-of-the-box.

---

## ☁️ Deployment (Hostinger Recommended)

<p align="center">
  <a href="https://connectcrm.tech/docs/deployment-hostinger">
    <img src="https://img.shields.io/badge/Step--by--step_guide-Click_Here-111?style=for-the-badge&logo=read-the-docs&logoColor=white" alt="Step-by-step guide" height="44">
  </a>
</p>

This CRM is built and optimized for **[Hostinger Managed Node.js](https://www.hostinger.com/web-apps-hosting)**. It's the fastest way to get a production-grade CRM live without needing a VPS or a Kubernetes cluster.

### Why Hostinger?
- **One-Click Git Deploy:** Connect your fork, push to `main`, and Hostinger builds and ships it automatically.
- **Managed Node.js Environment:** Next.js 16 features (App Router, Server Actions, ISR) work perfectly out of the box.
- **Free SSL & CDN:** HTTPS is mandatory for WhatsApp webhooks, and Hostinger handles it automatically.
- **Easy Env Variables:** Manage your `SUPABASE_*` and `WHATSAPP_*` secrets securely in the hPanel dashboard.

---

## 📚 Documentation & Resources

For comprehensive setup guides, please refer to the main documentation:

- 📖 **[Getting Started](https://connectcrm.tech/docs/getting-started)**
- 🗄️ **[Supabase Database Setup](https://connectcrm.tech/docs/supabase-setup)**
- 💬 **[WhatsApp Business API Config](https://connectcrm.tech/docs/whatsapp-setup)**
- 🔐 **[Environment Variables](https://connectcrm.tech/docs/environment-variables)**

*(Original docs from the Connect CRM project can be found at connectcrm.tech)*

---

## 📜 License

Released under the [MIT License](./LICENSE). 

**Fork it. Brand it. Host it.** 💙
