# HL Codeworks

Modern web development consultancy website built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript
- **Deployment**: Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home – Hero, Services, Portfolio preview, Testimonials |
| `/about` | About – Founders, Values, Skills |
| `/services` | Services – All offerings + Process |
| `/portfolio` | Portfolio – 3 detailed projects |
| `/contact` | Contact – Form + WhatsApp button |

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

## Customization

- Update contact details in `src/app/contact/page.tsx`
- Update all content in `src/lib/data.ts`
- Update brand colors in `tailwind.config.ts`
