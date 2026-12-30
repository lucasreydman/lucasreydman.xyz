# lucasreydman.com

Personal site for Lucas Reydman, live at [lucasreydman.com](https://lucasreydman.com). One scroll through the job, the projects and the résumé, with a page for each project and a one-page résumé sheet the PDF is printed from. Next.js 16, React 19, TypeScript and Tailwind v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

Copy lives in `content/`. Architecture, design rules and the screenshot workflow are in [AGENTS.md](AGENTS.md); read it before changing a scene.

Deployed on Vercel from `main`. The repo and the Vercel project keep their old `.xyz` names. The site moved to `.com` on 2026-12-30, and `next.config.ts` redirects the old addresses.
