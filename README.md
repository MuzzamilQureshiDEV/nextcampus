# Avenir Uni website

Landing page for Avenir Uni, a study-in-Malaysia consultancy for Pakistani students. Built with React 18, Vite, TypeScript, Tailwind CSS v4 and Motion.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/ (home page is prerendered to static HTML)
npm run preview   # serve the production build locally
```

## Before you go live (checklist)

- [ ] `src/config.ts`: WhatsApp number, email, address, office hours, social links
- [ ] `src/data/stats.ts`: real numbers (every value is a placeholder marked `TODO`)
- [ ] `src/data/universities.ts`: your real partner universities, fees and intakes
- [ ] `src/data/content.ts`: real testimonials (with the students' permission)
- [ ] `.env` / hosting env vars: `VITE_SITE_URL`, `VITE_FORM_ENDPOINT` (plus analytics IDs if you use them)
- [ ] `public/brand/facebook-cover.jpg`: social share image (1200×630 recommended)
- [ ] `public/robots.txt` and `public/sitemap.xml`: replace `www.example.com` with your domain
- [ ] `src/pages/Privacy.tsx`: review the privacy policy and set the date

## Changing content

All text lives in `src/data/`, so you never need to touch components:

| File | What it controls |
| --- | --- |
| `src/config.ts` | WhatsApp, email, address, hours, social links, nav links |
| `src/data/stats.ts` | Numbers in the counter strip |
| `src/data/programs.ts` | Programs tabs (Foundation → PhD) and the form's program list |
| `src/data/universities.ts` | University cards. Add `logo: "/universities/name.webp"` to show a logo (put the file in `public/universities/`, ~128×128 WebP) |
| `src/data/content.ts` | Why Malaysia cards, services, how-it-works steps, testimonials, FAQs |
| `src/data/intakes.ts` | Intake months used to build the "Preferred intake" dropdown (next 3, calculated automatically) |

## Connecting the form

**Default: email.** With `VITE_FORM_ENDPOINT` empty, the form POSTs to `/api/lead.php` (`public/api/lead.php`), which emails each lead to `admin@aveniruni.com` using the Hostinger server's mail. It checks the origin, validates and length-caps every field, and rate-limits each IP. Where PHP isn't available (Vercel preview, local dev) it falls back to [FormSubmit](https://formsubmit.co) to `site.leadEmail` in `src/config.ts`.

**Custom endpoint.** If `VITE_FORM_ENDPOINT` is set, the form POSTs JSON there instead. Fields: `name, whatsapp, city, qualification, programLevel, intake, message, university, consentWhatsApp, page, submittedAt`.

- **Formspree**: create a form and set `VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx`.
- **Google Sheets (Apps Script)**: deploy a web app with a `doPost(e)` that reads `JSON.parse(e.postData.contents)` and appends a row. Deploy it as "Anyone" and use the `/exec` URL. The site automatically sends `text/plain` to Apps Script to avoid CORS issues.
- **Your own API**: accept `POST` with `Content-Type: application/json` and return a 2xx status.

If no endpoint is set, `npm run dev` simulates a successful submission. In production the form shows an error and points users to WhatsApp. "Send on WhatsApp instead" always works: it opens `wa.me` with everything the student typed.

## Analytics

Set `VITE_GA_ID` (GA4, `G-XXXX`) and/or `VITE_META_PIXEL_ID`. They load only when set, and only after the page is idle, so they don't slow the first paint. A form submission fires `generate_lead` (GA) / `Lead` (Pixel). WhatsApp clicks fire `contact_whatsapp` / `Contact`.

## Deploying

**Vercel**: import the repo. Framework is Vite, the build command is `npm run build` and the output directory is `dist`. Add the env vars in Project → Settings → Environment Variables. `vercel.json` already handles routing and caching.

**Netlify**: import the repo. `netlify.toml` sets the build command, publish dir, SPA routing and cache headers. Add the env vars in Site settings → Environment variables.

Env vars are baked in at build time, so redeploy after changing them.

## How it's built

- `src/components/ui/` holds the reusable pieces: `PressButton`, `AnimatedTabs` (shared `layoutId` indicator, keyboard accessible), `Counter`, `ExpandingCard`, `MorphIcon`, `ExpandButton`.
- `src/sections/` has one file per page section. Everything below the stats strip is a lazy chunk (`src/pages/BelowFold.tsx`).
- **Performance**: the home page is server-rendered at build time (`src/entry-server.tsx` + `scripts/prerender.mjs`), so the headline and form show before any JavaScript runs. Motion's animation features load asynchronously via `LazyMotion`. The font is Plus Jakarta Sans (Google Fonts), self-hosted from `public/fonts/` and preloaded, which saves a connection to Google. The logo is inline SVG, so it needs no request. The form uses `zod/mini` to keep the bundle small.
- **Accessibility**: the site respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` + CSS). It has visible teal focus rings, labelled fields, a skip link, keyboard-operable tabs, accordion and carousel, and focus is trapped in an expanded university card.
- Brand files are in `public/brand/` (favicon, logos and the social icon used in the JSON-LD).
