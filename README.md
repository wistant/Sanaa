<p align="center">
  <img src="assets/wistant-symbol.png" alt="OnePay Logo" width="90" height="90" />
</p>

<h1 align="center">OnePay</h1>

<p align="center">
  <strong>All your subscriptions in one single place.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white&style=flat-square" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white&style=flat-square" alt="Expo" />
  <img src="https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB&style=flat-square" alt="React Native" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white&style=flat-square" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?logo=express&logoColor=white&style=flat-square" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white&style=flat-square" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Clerk-6C47FF?logo=clerk&logoColor=white&style=flat-square" alt="Clerk" />
  <img src="https://img.shields.io/badge/pnpm-F69220?logo=pnpm&logoColor=white&style=flat-square" alt="pnpm" />
  <img src="https://img.shields.io/badge/Turborepo-EF4444?logo=turborepo&logoColor=white&style=flat-square" alt="Turborepo" />
</p>

<p align="center">
  <a href="#application-preview">Preview</a> &bull;
  <a href="#overview">Overview</a> &bull;
  <a href="#monorepo-architecture">Architecture</a> &bull;
  <a href="#getting-started">Getting Started</a> &bull;
  <a href="#available-commands">Commands</a> &bull;
  <a href="#fork-notice--attribution">Fork Notice</a>
</p>

---

## Application Preview

<div align="center">
  <table>
    <tr>
      <td align="center" width="25%">
        <img src="assets/login.png" alt="OnePay Sign In Screen" width="100%" />
        <br />
        <sub><b>Authentication</b></sub>
      </td>
      <td align="center" width="25%">
        <img src="assets/inscription.png" alt="OnePay Registration Screen" width="100%" />
        <br />
        <sub><b>Onboarding & Sign Up</b></sub>
      </td>
      <td align="center" width="25%">
        <img src="assets/home.png" alt="OnePay Subscriptions List Screen" width="100%" />
        <br />
        <sub><b>Active Subscriptions</b></sub>
      </td>
      <td align="center" width="25%">
        <img src="assets/dashboard.png" alt="OnePay Spending Analytics Screen" width="100%" />
        <br />
        <sub><b>Analytics & Insights</b></sub>
      </td>
    </tr>
  </table>
</div>

---

> [!NOTE]
> **Fork Notice & Attribution**  
> This project is a fork and architectural restructuring of [`adrianhajdin/react-native-recurrly`](https://github.com/adrianhajdin/react-native-recurrly) by **Adrian Hajdin (JavaScript Mastery)**.  
> It has been re-architected into an end-to-end monorepo comprising a dedicated Node.js/Express backend API alongside the mobile client, rebranded under the **OnePay** identity with custom design tokens, automated email reminder workflows, and hoisted pnpm workspace orchestration.

---

## Overview

OnePay provides unified oversight over personal and business recurring payments to prevent unexpected renewals and track ongoing software costs.

- **Unified Registry**: Track subscriptions across categories, renewal intervals, payment methods, and price tiers.
- **Renewal Timelines**: Proactive schedule tracking to identify upcoming charges before billing occurs.
- **Spending Intelligence**: Instant breakdown of projected monthly and annual financial commitments.
- **Automated Workflows**: Background automation handling user alerts and email notifications ahead of billing events.

---

## Monorepo Architecture

The repository is structured as a pnpm workspace orchestrated via Turborepo:

```text
onepay/
├── apps/
│   ├── mobile/         # Mobile client (Expo SDK 54 / React Native 0.81)
│   └── api/            # Backend REST API (Node.js / Express / MongoDB)
├── assets/             # Brand assets and mobile application previews
├── packages/           # Shared libraries, configurations, and types
├── pnpm-workspace.yaml # Workspace definitions
├── turbo.json          # Pipeline definitions
└── package.json        # Root workspace scripts and tooling
```

### Component Breakdown

| Workspace | Technology Stack | Purpose |
| :--- | :--- | :--- |
| `apps/mobile` | Expo SDK 54, React Native 0.81, Expo Router v6, NativeWind v5, Clerk, PostHog | Cross-platform mobile client for iOS, Android, and Web |
| `apps/api` | Node.js (ESM), Express, MongoDB (Mongoose), Arcjet, Upstash Workflow (QStash), Nodemailer | Core REST API, security layer, and scheduled reminder dispatch |
| `packages/*` | TypeScript, shared configs | Reusable utilities, models, and design tokens across workspaces |

---

## Prerequisites

- **Node.js**: version `20.x` or higher
- **pnpm**: version `9.x` or higher
- **Expo Go** or a platform simulator (iOS Simulator / Android Emulator) for mobile execution

---

## Getting Started

### 1. Installation

Install all monorepo dependencies from the repository root:

```bash
pnpm install
```

### 2. Environment Setup

Configure the environment files for each application:

- **Mobile client**: Copy `apps/mobile/.env.example` to `apps/mobile/.env` and specify your Clerk and PostHog credentials:
  ```env
  EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
  POSTHOG_PROJECT_TOKEN=...
  POSTHOG_HOST=https://us.i.posthog.com
  ```

- **Backend API**: Create `apps/api/.env` with your database and integration secrets:
  ```env
  PORT=5500
  NODE_ENV=development
  DB_URI=mongodb+srv://...
  CLERK_SECRET_KEY=sk_test_...
  CLERK_PUBLISHABLE_KEY=pk_test_...
  ARCJET_KEY=...
  QSTASH_URL=...
  QSTASH_TOKEN=...
  EMAIL_PASSWORD=...
  ```

### 3. Running Locally

Execute applications individually or concurrently from the root directory:

```bash
# Run both the API and Mobile client in parallel
pnpm dev

# Run only the backend API (http://localhost:5500)
pnpm dev:api

# Run only the mobile application via Expo CLI
pnpm dev:mobile
```

---

## Available Commands

| Command | Action |
| :--- | :--- |
| `pnpm dev` | Starts both the API and the mobile client concurrently using Turborepo |
| `pnpm dev:mobile` | Launches the Expo development server for the mobile application |
| `pnpm dev:api` | Launches the Node.js Express API server with nodemon |
| `pnpm build` | Executes build pipelines across all workspace projects |
| `pnpm lint` | Runs ESLint across all projects in the monorepo |
| `pnpm tokens` | Synchronizes design tokens into NativeWind styling |
| `pnpm rebrand` | Executes the rebranding utility script for app identifiers |
| `pnpm clean` | Cleans build caches, Turborepo artifacts, and local node_modules |

---

## Credits & License

- Original upstream base: [`react-native-recurrly`](https://github.com/adrianhajdin/react-native-recurrly) by [Adrian Hajdin (JavaScript Mastery)](https://github.com/adrianhajdin).
- Full monorepo adaptation, backend services, and OnePay visual identity: **OnePay**.
