# PipelineAI Website

Multi-page marketing site for PipelineAI — AI-powered pipeline growth for IT firms. Built with Next.js 14 App Router, React, Tailwind CSS, Framer Motion, and Lucide React.

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/services` | Services + Calendly booking |
| `/about` | About + founder profile |
| `/contact` | Contact form + footer |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Install

```bash
cd pipelineai-website
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Set the **Root Directory** to `pipelineai-website` if the repo contains the parent folder.
4. Framework preset: **Next.js** (auto-detected).
5. Deploy — no extra environment variables required for the static/marketing pages.

Alternatively, from the project folder:

```bash
npx vercel
```

## Project Structure

```
app/
  page.tsx          # Home
  services/page.tsx
  about/page.tsx
  contact/page.tsx
  layout.tsx
  globals.css
components/         # Reusable UI
public/             # Static assets (founder image)
```

## Calendly

Services page embeds:

`https://calendly.com/kendallrobinson-pipelineai/30min`

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
