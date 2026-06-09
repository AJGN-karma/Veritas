<!-- VERITAS HERO BANNER -->
<p align="center">
  <img src="src/assets/images/veritas_hero_banner_1780988947875.png" alt="VERITAS Cyber Intelligence Banner" width="100%" style="border-radius: 12px; border: 1px solid rgba(6, 182, 212, 0.2); box-shadow: 0 20px 40px rgba(0, 0, 0, 0.7);" referrerpolicy="no-referrer" />
</p>

---

<p align="center">
  <img src="https://img.shields.io/badge/Status-Production%20Ready-06b6d4?style=for-the-badge&logo=shield" alt="Status" />
  <img src="https://img.shields.io/badge/Powered%20By-Google%20Gemini-3b82f6?style=for-the-badge&logo=google-gemini" alt="Gemini" />
  <img src="https://img.shields.io/badge/Stack-React%20%2B%20Express-000000?style=for-the-badge&logo=react" alt="Stack" />
  <img src="https://img.shields.io/badge/Deployment-Vercel%20%26%20CloudRun-black?style=for-the-badge&logo=vercel" alt="Deployment" />
</p>

# 🌌 VERITAS — AI-Powered Real-Time News Fact-Checking Platform

> **Spot misinformation instantly with a sophisticated, futuristic cyber-intelligence interface.**

**VERITAS** is a next-generation news evaluation, fact-validation, and analysis engine. Utilizing server-side Google Gemini models and search grounding paired with resilient offline heuristics, VERITAS empowers users to cross-verify viral breaking updates, regional geopolitical statements, and online public commentary with absolute precision.

---

## 🎭 The Design System & Visual Vibe

VERITAS is crafted and visually tailored around a **cyber-intelligence aesthetic** that rejects standard cookie-cutter templates in favor of a customized, tactile operator dashboard:

*   **Obsidian Dark Foundation**: Generous negative space featuring dark, deep glassmorphic textures (`bg-slate-950/75` with subtle glows) to minimize eye strain and establish a high-tech operations vibe.
*   **Active Cyber Accents**: Employs responsive **Veritas Cyan (`#06b6d4`)** for secure processes, amber yellows for cautionary risk evaluations, and toxic reds for proven disinformation.
*   **Animated Visual Feedback**: Interactive state loading, micro-fades, and sleek entering motions handled elegantly via **Motion (v12)** inside a responsive bento-grid matrix.
*   **Muted Monospace Elements**: Key analytical indices, quotas, and terminal logs styled elegantly using **JetBrains Mono** typography.

---

## ⚡ Key Architecture & Features

### 📡 1. Dynamic Gemini Verification
*   Utilizes the new `@google/genai` TypeScript SDK server-side alongside Google's live-grounding capability.
*   Exposes a comprehensive risk evaluation matrix: categorization, verdict severity, and direct source references.

### 🛡️ 2. Veritas Safeguard & Active Quota Fallback
*   Features a sophisticated server-side rate limit and API failure catch engine.
*   **Intellectual Baseline Handling**: If Google Gemini's live grounding limits are tripped, the system triggers custom regional presets (like Indian election contexts pointing to official Election Commission databases) or serves clean warning banners in the UI to notify the user.

### 🌐 3. Firestore & Archival Core
*   Saves search trails, metrics, and verifications to Firebase Firestore.
*   Automatically down-shifts to static local in-memory storage if Firebase configurations aren't provided — meaning Zero config crashes.

### 🍱 4. Interactive Analytical Panels
*   **Verification Index & Audio Signals**: Audible alert cues, telemetry feedback, and crisp visual statuses for each result.
*   **Claim Risk Assessment**: Visual dial charts showing systemic threat indices (LOW/MEDIUM/HIGH).

---

## 🚀 Rapid Local Setup

Get your cyber-intelligence terminal up and running in under **3 minutes**.

### 📦 1. Clone & Install Dependencies
```bash
git clone <your-repository-url>
cd veritas
npm install
```

### 🔑 2. Configure Environment Variables
Create a `.env` file in your root folder:
```env
# Google Gemini API key (Get one from Google AI Studio)
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Firebase Configs (If empty, falls back seamlessly to in-memory)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

### ⚙️ 3. Launch Development Server
```bash
npm run dev
```
The terminal activates a local server hosting the application at `http://localhost:3000`.

### 🛡️ 4. Build and Compile for Production
```bash
npm run build
npm run start
```

---

## ☁️ Continuous Hosting & Vercel Deployment

This repository is optimized out-of-the-box for serverless host architectures like **Vercel**:

### Automatic Serverless Layout
We've pre-configured the Express engine using serverless entry routing rules inside `/api/index.ts` and `/vercel.json`:

1.  **Vercel Routing (`vercel.json`)**: Matches and forwards standard `/api/*` endpoints to Serverless Functions dynamically.
2.  **Stateless Execution**: The server listens only in native development while letting Vercel handle request handlers automatically in production.

To deploy in minutes:
1.  Connect your repository (e.g., GitHub) directly inside the Vercel Dashboard, or run `vercel` via CLI.
2.  Configure your `GEMINI_API_KEY` inside the **Vercel Environment Variables** panel.
3.  Deploy! The frontend build and serverless routes initialize seamlessly.

---

<p align="center" style="margin-top: 40px; font-size: 11px; opacity: 0.5; font-family: monospace;">
  VERITAS SECURE CORE // TELEMETRY VERIFIED // TERMINAL READY
</p>
