<p align="center">
  <img src="apps/mobile/assets/sanaa-kit/icon.png" alt="Sanaa Icon" width="88" height="88" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/mobile/assets/sanaa-kit/sanaa-logo-sombre.png" />
    <source media="(prefers-color-scheme: light)" srcset="apps/mobile/assets/sanaa-kit/sanaa-logo.png" />
    <img src="apps/mobile/assets/sanaa-kit/sanaa-logo.png" alt="Sanaa" width="220" />
  </picture>
</p>

<p align="center">
  <strong>All your subscriptions in one single place.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/pnpm-v9.15.0-F69220?logo=pnpm&logoColor=white&style=flat-square" alt="pnpm" />
  <img src="https://img.shields.io/badge/Turborepo-v2.4.4-EF4444?logo=turborepo&logoColor=white&style=flat-square" alt="Turborepo" />
  <img src="https://img.shields.io/badge/TypeScript-v5.9.2-3178C6?logo=typescript&logoColor=white&style=flat-square" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-v20+-339933?logo=node.js&logoColor=white&style=flat-square" alt="Node.js" />
  <br />
  <img src="https://img.shields.io/badge/Expo-v54.0.33-000020?logo=expo&logoColor=white&style=flat-square" alt="Expo" />
  <img src="https://img.shields.io/badge/React_Native-v0.81.5-20232A?logo=react&logoColor=61DAFB&style=flat-square" alt="React Native" />
  <img src="https://img.shields.io/badge/React-v19.1.0-20232A?logo=react&logoColor=61DAFB&style=flat-square" alt="React" />
  <img src="https://img.shields.io/badge/Expo_Router-v6.0.23-000020?logo=expo&logoColor=white&style=flat-square" alt="Expo Router" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4.2.2-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/NativeWind-v5.0.0-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square" alt="NativeWind" />
  <br />
  <img src="https://img.shields.io/badge/Express-v4.21.2-000000?logo=express&logoColor=white&style=flat-square" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-v8.10.0-47A248?logo=mongodb&logoColor=white&style=flat-square" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Clerk-v3.2.0-6C47FF?logo=clerk&logoColor=white&style=flat-square" alt="Clerk" />
  <img src="https://img.shields.io/badge/Arcjet-v1.0.0-5B21B6?logo=shield&logoColor=white&style=flat-square" alt="Arcjet" />
  <img src="https://img.shields.io/badge/Upstash_Workflow-v0.2.7-00E599?logo=upstash&logoColor=white&style=flat-square" alt="Upstash" />
  <img src="https://img.shields.io/badge/PostHog-v4.37.6-1D1D1D?logo=posthog&logoColor=white&style=flat-square" alt="PostHog" />
</p>

<p align="center">
  <a href="#application-preview">Preview</a> &bull;
  <a href="#overview">Overview</a> &bull;
  <a href="#monorepo-architecture">Architecture</a> &bull;
  <a href="#technology-stack--versions">Tech Stack</a> &bull;
  <a href="#getting-started">Getting Started</a> &bull;
  <a href="#available-commands">Commands</a> &bull;
  <a href="#fork-notice--attribution">Fork Notice</a>
</p>

## Application Preview

<div align="center">
  <table>
    <tr>
      <td align="center" width="25%">
        <img src="assets/login.png" alt="Sanaa Sign In Screen" width="100%" />
        <br />
        <sub><b>Authentication</b></sub>
      </td>
      <td align="center" width="25%">
        <img src="assets/inscription.png" alt="Sanaa Registration Screen" width="100%" />
        <br />
        <sub><b>Onboarding & Sign Up</b></sub>
      </td>
      <td align="center" width="25%">
        <img src="assets/home.png" alt="Sanaa Subscriptions List Screen" width="100%" />
        <br />
        <sub><b>Active Subscriptions</b></sub>
      </td>
      <td align="center" width="25%">
        <img src="assets/dashboard.png" alt="Sanaa Spending Analytics Screen" width="100%" />
        <br />
        <sub><b>Analytics & Insights</b></sub>
      </td>
    </tr>
  </table>
</div>

---

## Overview

Sanaa provides unified oversight over personal and business recurring payments to prevent unexpected renewals and track ongoing software costs.

- **Unified Registry**: Track subscriptions across categories, renewal intervals, payment methods, and price tiers.
- **Renewal Timelines**: Proactive schedule tracking to identify upcoming charges before billing occurs.
- **Spending Intelligence**: Instant breakdown of projected monthly and annual financial commitments.
- **Automated Workflows**: Background automation handling user alerts and email notifications ahead of billing events.

---

## Monorepo Architecture

The repository is structured as a pnpm workspace orchestrated via Turborepo:

```text
sanaa/
├── apps/
│   ├── mobile/         # Mobile client (Expo SDK 54 / React Native 0.81)
│   └── api/            # Backend REST API (Node.js / Express / MongoDB)
├── assets/             # Mobile application previews and project specs
├── packages/           # Shared libraries, configurations, and types
├── pnpm-workspace.yaml # Workspace definitions
├── turbo.json          # Pipeline definitions
└── package.json        # Root workspace scripts and tooling
```

---

## Technology Stack & Versions

### Workspace Applications

| Domain | Package / Tool | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Monorepo** | [pnpm](https://pnpm.io/) | `9.15.0` | Hoisted dependency management and workspace routing |
| **Monorepo** | [Turborepo](https://turbo.build/) | `2.4.4` | Build pipeline and parallel process orchestration |
| **Monorepo** | [TypeScript](https://www.typescriptlang.org/) | `5.9.2` | Static type checking and interface contracts |
| **Mobile (`apps/mobile`)** | [Expo](https://expo.dev/) | `54.0.33` | Application platform and native runtime |
| **Mobile (`apps/mobile`)** | [React Native](https://reactnative.dev/) | `0.81.5` | Cross-platform mobile UI framework |
| **Mobile (`apps/mobile`)** | [React](https://react.dev/) | `19.1.0` | UI component library |
| **Mobile (`apps/mobile`)** | [Expo Router](https://docs.expo.dev/router/introduction/) | `6.0.23` | File-system based typed routing |
| **Mobile (`apps/mobile`)** | [Tailwind CSS](https://tailwindcss.com/) | `4.2.2` | Utility-first styling engine |
| **Mobile (`apps/mobile`)** | [NativeWind](https://www.nativewind.dev/) | `5.0.0-preview.3` | Tailwind CSS compiler for React Native |
| **Mobile (`apps/mobile`)** | [PostHog React Native](https://posthog.com/) | `4.37.6` | Product telemetry and analytics |
| **Backend (`apps/api`)** | [Node.js](https://nodejs.org/) | `>= 20.x` | Server runtime (ES Modules) |
| **Backend (`apps/api`)** | [Express](https://expressjs.com/) | `4.21.2` | HTTP REST API framework |
| **Backend (`apps/api`)** | [Mongoose / MongoDB](https://mongoosejs.com/) | `8.10.0` | ODM data modeling and database persistence |
| **Security & Auth** | [Clerk Backend / Expo](https://clerk.com/) | `3.2.0 / 3.1.5` | Unified user authentication and token handling |
| **Security** | [Arcjet](https://arcjet.com/) | `1.0.0-beta.2` | Rate limiting, bot detection, and attack protection |
| **Automation** | [Upstash Workflow](https://upstash.com/docs/workflow/overview) | `0.2.7` | Durable QStash execution for email alerts |
| **Mailing** | [Nodemailer](https://nodemailer.com/) | `6.10.0` | Transactional email delivery |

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
 
> This project is a fork and architectural restructuring of [`adrianhajdin/react-native-recurrly`](https://github.com/adrianhajdin/react-native-recurrly) by **Adrian Hajdin (JavaScript Mastery)**.  
> It has been re-architected into an end-to-end monorepo comprising a dedicated Node.js/Express backend API alongside the mobile client, rebranded under the **Sanaa** identity with custom design tokens, automated email reminder workflows, and hoisted pnpm workspace orchestration.
