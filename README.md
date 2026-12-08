# Varun N S — AI & ML Engineering Portfolio

Premium personal engineering portfolio built with React, TypeScript, Tailwind CSS, Three.js / React Three Fiber, Framer Motion, and Recharts using the **Obsidian Intelligence** design system.

## Featured Engineering Work

1. **Project Sentinel (SentinelLoop)** — AI-Powered Self-Healing Cloud Operations System ([varunns2007/Trivora](https://github.com/varunns2007/Trivora))
2. **SmartWasteGrid** — AI & Quantum-Driven Smart Waste Logistics Platform ([varunns2007/SmartWasteGrid](https://github.com/varunns2007/SmartWasteGrid))
3. **CANOPIX (PUSHPA)** — Autonomous Forest Intelligence & Anti-Deforestation Defense System ([varunns2007/CANOPIX](https://github.com/varunns2007/CANOPIX))
4. **LensGuard (CleanCheck)** — Smart Contact Lens Hygiene & Wear-Time Monitoring System ([varunns2007/LensGuard](https://github.com/varunns2007/LensGuard))

Each project includes a dedicated case-study route (`/projects/:id`) and an interactive client-side walkthrough simulation (`/projects/:id/demo`).

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run typecheck
npm run lint
npm run build
```

## Owner Customization & Pending Assets

- **Privacy-Safe Résumé PDF:** Place a redacted PDF (without personal phone number) at `public/documents/VARUN_NS_RESUME.pdf` and set `resumePdfPath: '/documents/VARUN_NS_RESUME.pdf'` in `src/data/profile.ts`.
- **Certificate Files:** Drop verified PDF/image files in `public/certificates/` and configure `certificateFile` or `verificationUrl` in `src/data/certifications.ts`.
- **Competitive Profile URLs:** Set `profileUrl` for LeetCode and SkillRack in `src/data/achievements.ts`.
- **Individual Contributions:** Populate `contributions` in `src/data/projects.ts` once confirmed.

## Deployment (Vercel / Netlify)

- `vercel.json` is preconfigured with SPA fallback rewrites (`/(.*) -> /index.html`).
- Build command: `npm run build` · Output directory: `dist`.
