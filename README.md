# Hotel Ganesh Prasad — Website

A responsive, frontend-only hotel website built with React + Vite. No backend, database, ordering, payment or booking system is included.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Production build
Run `npm run build`. The deployable static site is generated in `dist/`.

## Deploy
You can deploy the `dist` folder to Vercel, Netlify, or another static hosting provider. For Vercel, import the repository and use:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Included
- Animated branded loading screen
- Responsive sidebar navigation / mobile navigation
- Home dashboard, Rooms & Stay, Menu, Gallery, Contact & Location
- Light/dark theme toggle
- Custom cursor on desktop
- Gallery lightbox
- Google Maps embed and directions link
- Call and email links

## Notes
- Menu is display-only; there is no ordering functionality.
- Restaurant hours: 6:30 AM–7:30 PM.
- Lodging enquiries: 24 hours by phone.
- Replace or add images in `public/images` if you update the hotel's photographs.
- Contact and location details are in `src/main.jsx`.
