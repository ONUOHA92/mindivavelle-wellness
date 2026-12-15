# We Listen Mental Wellness — Next.js replica

Next.js 14 (App Router, TypeScript). No UI libraries; styling is plain CSS in `app/globals.css`.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Structure
- `app/` — pages: `/`, `/services`, `/fees-insurance`, `/about`, `/contact`
- `components/` — Header (mobile menu), Footer (+ mobile call bar), CtaBand, Photo
- `lib/site.ts` — phone, nav, insurance list, conditions, image URLs, booking/form widget URLs

## Notes
- Images are hotlinked from the original site's CDN (allowed in `next.config.js`).
  To self-host: download them into `public/` and change the URLs in `lib/site.ts`.
- The booking calendar and contact form are the original GoHighLevel embeds (iframes).
  Replace the URLs in `lib/site.ts` with your own.
- Colors, fonts and layout are an interpretation of the original, not a pixel copy.
