# Muhammad Awais — Portfolio Website

Professional multi-page portfolio for web & mobile development services.

## Features

- **Pages:** Home, About, Services (+ detail), Portfolio (+ case studies), Pricing, Blog, Contact
- **Animations:** Framer Motion scroll reveals, page transitions, auto-play testimonials carousel
- **Smooth scroll:** Lenis
- **AI Assistant:** Google Gemini 2.5 Flash chat widget
- **Contact:** Form with validation, WhatsApp float button, email CTA
- **About:** GitHub contribution graph (`mawaisamjad`)
- **Theme:** Dark/light mode toggle
- **SEO:** Metadata, Open Graph, sitemap, robots.txt

## Quick Start

```bash
npm install
cp .env.example .env.local
# Add GEMINI_API_KEY to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** If the dev server exits immediately in Cursor's terminal, the `dev` script includes a stdin keepalive workaround. You can also use an external terminal.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | Yes | From [Google AI Studio](https://aistudio.google.com/app/apikey) |
| `CONTACT_WEBHOOK_URL` | No | Formspree / Resend webhook for contact form |
| `NEXT_PUBLIC_SITE_URL` | No | Production URL for sitemap |

## Customize

Edit `src/config/site.config.ts` for all content: personal info, services, projects, pricing, FAQ.

Replace `public/resume.pdf` with your actual resume PDF.

## Deploy (Vercel)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add `GEMINI_API_KEY` in Environment Variables
4. Deploy

## Tech Stack

Next.js 16 · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis · Gemini AI · React Hook Form · Zod
