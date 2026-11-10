# 🗳️ TRUEVOTE — Demo Build

*Your Voice. Verified. Immutable.*

A working, runnable prototype of a national online voting platform, built with **React + Vite + TypeScript + Tailwind CSS**. It runs entirely in your browser with mock data — no backend, database, or API keys required to try it out.

---

## 🚀 Quick start

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build a static production bundle:
```bash
npm run build
npm run preview
```

## 🔑 Demo credentials

| Role  | National ID | Password    |
|-------|-------------|-------------|
| Voter | `30011223`  | `Passw0rd!` |
| Admin | `ADMIN001`  | `Admin123!` |

Two more demo voters are seeded (`30011224`, `30011225`, same password). You can also register a brand-new voter — registration is auto-approved in this build so the demo flow is never blocked.

Everything is stored in your browser's `localStorage` (key `truevote-store-v1`). Clear it, or go to **Admin → Election Settings → Reset Mock Data**, to start fresh.

---

## ✅ What's fully working in this build

- **Landing page** — hero, live (real, mock-dataset-driven) stats, how-it-works, security showcase, candidate preview, countdown, FAQ
- **Multi-step registration** (identity → contact → location with cascading County/Constituency/Ward/Polling Station → security → review)
- **Login / logout**, role-based routing (voter vs admin)
- **Voter dashboard** with registration status, polling station, and voting CTA
- **Voting booth** — one ballot per applicable position, review screen with password re-confirmation, "cannot be changed" warning
- **Real client-side hash-chain ledger** — every vote is SHA-256 hashed (via the Web Crypto API) and chained to the previous block, exactly like the spec's blockchain layer, just running in-browser instead of on Hyperledger
- **QR + PDF receipt** (`qrcode.react` + `jsPDF`/`html2canvas`) with a unique receipt code
- **Public Verify page** — looks up a receipt code and confirms the block/timestamp without revealing the vote
- **Public Blockchain Explorer** with a live chain-integrity check
- **Results portal** — bar chart (Recharts), ranked leaderboard, county drill-down selector, sealed until admin publishes, certified badge
- **Admin dashboard** — KPIs, turnout chart, activity feed
- **⭐ Candidate enrollment** — add/edit/disqualify/remove candidates; changes reflect **instantly** on the public `/candidates` page (this was an explicit acceptance criterion)
- **Voter management** — approve/reject, search/filter
- **Results publishing & certification** workflow
- **Rafiki chatbot** — rule-based (no API key needed), floating on every page, can navigate you around the app
- **Dark/light mode**, responsive layout, English/Kiswahili language toggle, toast notifications, friendly error codes (`AUTH_001`, `VOTE_001`, etc.)

## 🧩 What's intentionally simplified (and how to extend it)

This build has **no real backend** — it's a frontend-only prototype so you can run it with one command. To take it to production, per the original spec:

| Area | This demo | Production path |
|---|---|---|
| Data storage | Browser `localStorage` via Zustand | Firebase Firestore (schema is already documented in the original prompt) or Postgres |
| Auth | Plaintext password match in-browser | Firebase Auth / your IdP + bcrypt + JWT, real OTP via Twilio (SMS) + SendGrid (email) |
| Blockchain | Real SHA-256 chain, but stored client-side | Move the same hash-chain logic server-side (Node/Express), persist in Firestore, optionally graduate to Hyperledger Fabric |
| Real-time results | Recomputed from local state | Socket.io channels (`results:live`, `turnout:live`, `blocks:new`) broadcasting from the server |
| Chatbot | Rule-based keyword matching | Swap `src/components/Chatbot.tsx`'s `reply()` function for an OpenAI/Claude API call, keep the rule-based version as an offline fallback |
| Rate limiting / anti-fraud | None (demo) | Redis-backed rate limiting, reCAPTCHA v3, anomaly alerts as described in the original spec's security table |
| i18n | Small hand-rolled EN/SW dictionary (`src/i18n`) | Swap in `react-i18next` for full coverage, pluralization, and more languages |
| Geography scale | 3 counties / 6 constituencies / 12 wards / 24 stations (kept small so the demo stays fast) | Swap `src/lib/seed.ts` for a real geography import (CSV/JSON → seed script) |

The code is structured so each of these is a contained swap — the UI, routing, and ballot/results logic don't need to change when you plug in a real backend.

## ✨ Extra features added beyond the original spec

- A **live blockchain-integrity checker** on the public Explorer page (recomputes every block's hash on the fly and flags tampering)
- **Practice/sandbox** entry point from the voter dashboard
- **Danger-zone "Reset Mock Data"** button in Admin so you can demo the whole flow repeatedly without editing localStorage by hand
- Friendly, spec-matching error codes (`AUTH_001`, `VOTE_001`, `VOTE_002`, `REG_001`, etc.) surfaced via toast notifications
- Party/position filtering and search on both the public Candidates page and the Admin candidate table

## 📁 Project structure

```
src/
  types.ts            # shared TypeScript types
  lib/crypto.ts        # SHA-256 hashing, ID generation
  lib/seed.ts           # mock geography, parties, candidates, voters, election
  store/store.ts        # Zustand store — the "backend" (auth, voting, blockchain, admin actions)
  i18n/                 # tiny EN/SW dictionary + context
  components/           # Navbar, Footer, Chatbot (Rafiki), ThemeToggle, Toast, route guards
  pages/                 # one file per route
  pages/admin/            # admin-only routes
```

## ⚠️ Note

This is a **demo/prototype build with mock data only**. Do not enter real National ID numbers, passwords you reuse elsewhere, or any real personal information — nothing here is encrypted at rest or audited for production security.
