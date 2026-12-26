# Rescue The Girl Child Foundation — Website

A production-ready, multi-page Next.js 14 (App Router) site for the
foundation, built with TypeScript and Tailwind CSS.

## What's included

- **9 pages**: Home, About, Programs, Impact, Success Stories, Events &
  Campaigns, Gallery, Donate (+ success/failed), Contact
- Sticky nav with mobile menu and dark mode toggle
- Functional donation flow: `/donate` → Stripe Checkout (`/api/checkout`) →
  `/donate/success` or `/donate/failed`
- WhatsApp / email / phone links throughout — **no contact forms, no ticket
  purchase, no login system**, per the brief
- Filterable gallery with lightbox, animated impact statistics, testimonial
  carousel, interactive tabs, timeline
- All content lives in `lib/content.ts` and `lib/site-config.ts` for easy
  editing without touching component code

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in STRIPE_SECRET_KEY
npm run dev
```

Visit `http://localhost:3000`.

## Configuring Stripe (Donate page)

1. Create a [Stripe](https://dashboard.stripe.com) account (or use your
   existing one).
2. Copy your **secret key** (test or live) from the Stripe dashboard.
3. Add it to `.env.local`:
   ```
   STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxx
   ```
4. That's it — one-time and monthly donations, custom amounts, cards,
   Apple Pay and Google Pay are all handled automatically by Stripe
   Checkout. No further code changes are needed.
5. In production, set `STRIPE_SECRET_KEY` (and optionally
   `NEXT_PUBLIC_SITE_URL`) as environment variables on your host (Vercel,
   Netlify, etc.).

Until `STRIPE_SECRET_KEY` is set, the Donate form will show a friendly
"payments are not configured yet" message instead of erroring out.

## Contact form (Formspree)

1. Sign up at [formspree.io](https://formspree.io) and create a form. Set the
   email address that should receive enquiries.
2. Copy the form ID (the part after `/f/` in the endpoint URL).
3. Add `NEXT_PUBLIC_FORMSPREE_FORM_ID=your_id` to `.env.local` and to your
   host's environment variables, then rebuild/redeploy.
4. In the Formspree form settings, add your live domain under allowed domains
   if you want to block submissions from other sites.

Until the ID is set, the form is hidden. The Contact page works without it.

## Editing content

- **Contact details, WhatsApp number, social links** → `lib/site-config.ts`
- **Programs, success stories, events, gallery images** → `lib/content.ts`
- **Page copy** (headlines, mission/vision, etc.) → each `app/**/page.tsx`

## Images

This build uses lightweight CSS/SVG "visual" placeholders
(`components/Visual.tsx`) instead of stock photography, since no real
photos of the foundation's beneficiaries were provided. To swap in real
photography:

1. Add your images to `/public/images/`.
2. Replace `<Visual seed={...} label={...} />` usages with a Next.js
   `<Image>` component pointing at your files.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom design tokens matching the foundation's brand colors)
- Stripe (`stripe` npm package) for donations
- No external UI libraries — everything is hand-built and dependency-light

## Build & deploy

```bash
npm run build
npm start
```

Deploys cleanly to Vercel, Netlify, or any Node.js host. Remember to set
`STRIPE_SECRET_KEY` in your hosting provider's environment variables.
