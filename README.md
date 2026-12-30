# Shivansh Srivastava — 2026 Archive

A personal interactive time capsule built for the **[DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30)** (and eligible for **Best Use of Google AI** via Gemini 2.5 Flash).

## Features
- **Live GitHub Sync:** Fetches public repo & follower counts from `api.github.com/users/shivansh01-24` with a verified snapshot fallback.
- **Filterable Artifact Index:** Browse 2026 Chrome MV3 extensions, open-source PRs (`livekit/agents#9687`, `shogo-labs/shogo-ai#2532`, `wxt-dev/wxt` `#1674`/`#1281`), full-stack apps, hardware builds (`ESP-EMO`), awards, and Oracle certifications.
- **Google AI Reflection Lab (`/api/reflect`):** Vercel Serverless Function powered by **Gemini 2.5 Flash** (`GEMINI_API_KEY`) that synthesizes recaps, lessons learned, and Q1 2027 focus plans strictly from verified 2026 archive data — with an offline fallback when no API key is configured.
- **2027 Goals Capsule:** Interactive checklist saved in `localStorage`.

## Architecture
```mermaid
flowchart LR
  U[Browser / Visitor] --> V[Vite + React 18 Archive UI]
  V --> GH[GitHub Public API]
  V --> API["Vercel Function /api/reflect"]
  API --> G[Google AI — Gemini 2.5 Flash]
  API -. "No key / fallback" .-> F[Grounded Local Synthesis]
```

## Local Development
```bash
npm install
npm run dev
```

To enable live Gemini reflections on Vercel or locally, set:
```env
GEMINI_API_KEY=your_google_ai_studio_key
```

## License
MIT
