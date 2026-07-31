# ConstructFlow AI

> **AI-Powered Construction & Procurement Operating System**
> An intelligent operating system for contractors, engineering firms, and project managers.

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2-61dafb)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)](https://tailwindcss.com)
[![Drizzle](https://img.shields.io/badge/Drizzle-0.45-c5f74f)](https://orm.drizzle.team)

ConstructFlow AI brings together BOQs, procurement, subcontractors, schedules, invoices, and reporting into a single AI-assisted workspace. The UI is built with an enterprise SaaS aesthetic inspired by Linear, Notion, Stripe Dashboard, Ramp, and Figma.

---

## ✨ Features

- **14 fully connected screens** — Dashboard, Projects, Project Details, BOQ Manager, Procurement, Suppliers, Warehouse, Equipment, Budget, Reports, AI Assistant, Notifications, Settings, and Supplier Comparison
- **AI-powered workflows** — generate BOQs from natural language, draft RFQs, predict project delays, summarize meetings, recommend suppliers
- **Interactive charts** — burn rate, workforce allocation, cash flow, project health, cost breakdown (Recharts)
- **Realistic sample data** — 8 projects, 12 suppliers, 12 BOQ items, 12 POs, 12 inventory SKUs, 10 equipment items
- **Every button does something** — approve POs, scan barcodes, schedule equipment maintenance, compare supplier quotes, run AI forecasts
- **Enterprise design system** — Inter + IBM Plex Mono, strict 8px grid, AA contrast, keyboard navigation, fast 200ms animations

---

## 🧱 Tech Stack

| Layer       | Tool                                  |
| ----------- | ------------------------------------- |
| Framework   | Next.js 16 (App Router)               |
| Language    | TypeScript 5.9                        |
| UI          | React 19, Tailwind CSS 4              |
| Charts      | Recharts                              |
| Icons       | Lucide React                          |
| Database    | PostgreSQL via Drizzle ORM (optional) |
| Lint/Format | ESLint 9                              |

---

## 🚀 Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Set up environment (optional — the demo works without a database)
cp .env.example .env.local

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app redirects to `/dashboard`.

> **Note:** The dashboard, projects, BOQ, procurement, suppliers, warehouse, equipment, budget, reports, AI assistant, notifications, and settings screens all use the in-memory sample dataset in `src/lib/data.ts`. The PostgreSQL schema in `src/db` is provided for production use; you do not need a running database to explore the UI.

### Available Scripts

```bash
npm run dev        # Start the development server
npm run build      # Production build
npm run start      # Start the production server
npm run lint       # Run ESLint
npm run typecheck  # TypeScript check (tsc --noEmit)
```

---

## ☁️ Deploy to Vercel

The fastest way to deploy:

### Option A — Vercel Dashboard (one-click import)

1. Push the project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects it as a **Next.js** project — no configuration needed.
4. Click **Deploy**. The build takes ~30–60 seconds.

### Option B — Vercel CLI

```bash
# Install the Vercel CLI
npm i -g vercel

# Deploy from the project root
vercel        # preview deployment
vercel --prod # production deployment
```

### Environment Variables (optional)

The app works out-of-the-box with no environment variables. The DB connection is only used if you wire up a real Postgres instance.

| Variable       | Required | Description                                                                                  |
| -------------- | -------- | -------------------------------------------------------------------------------------------- |
| `DATABASE_URL` | No       | PostgreSQL connection string. Only needed if you want to persist data via Drizzle ORM.       |

To add a database, use [Vercel Postgres](https://vercel.com/storage/postgres), [Neon](https://neon.tech), [Supabase](https://supabase.com), or [Railway](https://railway.app), then push the schema:

```bash
npx drizzle-kit push
```

---

## 📁 Project Structure

```
.
├── public/                      # Static assets
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── api/health/          # Health check endpoint
│   │   ├── assistant/           # AI Assistant screen
│   │   ├── boq/                 # Bill of Quantities
│   │   ├── budget/              # Budget & Cash Flow
│   │   ├── dashboard/           # Main dashboard
│   │   ├── equipment/           # Equipment management
│   │   ├── notifications/       # Notification center
│   │   ├── procurement/         # Procurement workflow
│   │   ├── projects/            # Projects list & [id] details
│   │   ├── reports/             # Reports & analytics
│   │   ├── settings/            # Workspace settings
│   │   ├── suppliers/           # Supplier directory
│   │   ├── warehouse/           # Inventory & warehouses
│   │   ├── globals.css          # Tailwind + design tokens
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Home → /dashboard
│   ├── components/              # Shared UI
│   │   ├── Shell.tsx            # App shell (sidebar + topbar)
│   │   └── ui.tsx               # Buttons, cards, tables, modals, toasts
│   ├── db/                      # Drizzle ORM
│   │   ├── index.ts             # DB client (graceful when DATABASE_URL is missing)
│   │   └── schema.ts            # Tables: projects, boqItems, suppliers, etc.
│   └── lib/                     # Utilities & data
│       ├── cn.ts                # className helper
│       ├── data.ts              # Sample data (8 projects, 12 suppliers, etc.)
│       └── use-toasts.ts        # Toast hook
├── .env.example                 # Environment variable template
├── .gitignore
├── eslint.config.mjs
├── next.config.ts               # Next.js configuration
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

---

## 🎨 Design System

| Token              | Value      | Usage                          |
| ------------------ | ---------- | ------------------------------ |
| Background         | `#F8FAFC`  | Page background                |
| Card               | `#FFFFFF`  | Surfaces                       |
| Primary            | `#1E3A8A`  | Brand, primary actions         |
| Accent             | `#F59E0B`  | Highlights, AI, attention      |
| Success            | `#22C55E`  | Positive state                 |
| Warning            | `#F97316`  | Caution                        |
| Danger             | `#DC2626`  | Destructive                    |
| Text               | `#111827`  | Primary text                   |
| Secondary Text     | `#6B7280`  | Helper text                    |
| Borders            | `#E5E7EB`  | Dividers, input borders        |
| **Font (UI)**      | Inter      | 400 / 500 / 600 / 700          |
| **Font (Numbers)** | IBM Plex Mono | Tabular figures throughout |

---

## 🧪 What's Wired Up

Every button in the UI does something. A few highlights:

- **Project row click** → opens Project Details (`/projects/[id]`)
- **AI Price Suggestions** in BOQ → modal with savings calculations
- **Excel Import** in BOQ → 5-step AI progress animation
- **Approve / Reject / Ship / Delivered** in Procurement → updates state, fires toast
- **Compare Quotes** in Suppliers → AI-ranked award modal
- **Auto-Reorder** in Warehouse → fires toast for low-stock items
- **Barcode Scan** in Warehouse → mock camera + item lookup
- **AI Chat** in Assistant → 6 smart responses with attachments & action buttons
- **Quick Create** in Topbar → routes to Projects

---

## 📝 License

This prototype was generated for the **Flowstep Challenge**. It is provided as-is for demonstration purposes.
