# Muted LLC Website

Responsive single-page website for Muted LLC, built with Next.js, React, TypeScript, Tailwind CSS, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

Import this directory into Vercel. The framework preset will be detected as Next.js; no additional build configuration is required.

## Contact form

`components/Contact.tsx` currently provides validated frontend behavior only. Replace the placeholder inside `handleSubmit` with a Formspree, Resend, EmailJS, or custom API request before production use.

## Main files

- `app/layout.tsx`: SEO metadata and page shell.
- `app/page.tsx`: Main page composition.
- `app/globals.css`: Global styles and shared layout rules.
- `components/`: Individual website sections and interactive navigation/form components.
- `public/muted-product-ecosystem.png`: Original generated hero visual.
