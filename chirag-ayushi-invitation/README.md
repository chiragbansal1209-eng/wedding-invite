# Chirag & Ayushi — Royal Wedding Invitation

A mobile-first React + Vite wedding invitation with a burgundy-and-gold theme, clickable wax seal, layered 3D envelope, invitation reveal, countdown, event cards and Google Maps link.

## Run locally
1. Install Node.js (18+).
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL shown by Vite.

## Customize before sharing
Open `src/App.jsx` and edit the `wedding` object near the top:
- `dateLabel` and `dateISO` (countdown target)
- `venue` and `mapUrl`
- `events` names, dates, timings and notes

The function timings are placeholders because exact timings were not provided. Replace them before publishing. The music toggle is currently a visual control only; add a licensed audio file and playback logic if you want background music.

## Deploy
Push the folder to GitHub and import it into Vercel, or run `npm run build` and deploy the generated `dist` folder.
