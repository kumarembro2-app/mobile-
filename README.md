# Invoicing App Prototype

This repo contains a **web** invoicing app (vanilla HTML/JS) and a **mobile** prototype (Expo React Native for iOS).

- Web runs instantly: open `web/index.html` in a browser.
- Mobile runs with Expo: `npm install` then `npx expo start` inside the `mobile` folder.

## Features (Prototype)
- Create/edit invoice meta (seller, buyer, date, IDs).
- Add/remove line items, automatic totals.
- Generate **PDF** in-browser (no server) mirroring your provided invoice format.
- Load a ready **sample invoice** (`sample_data/sample_invoice.json`).

## Web (Vanilla JS + jsPDF)
- No build toolchain needed.
- Uses CDN scripts for `jspdf` and `jspdf-autotable`.
- Save/Load JSON, and **Export PDF** that looks like your sample invoice.

### Run
Just open `web/index.html`.

## Mobile (Expo React Native)
- Simple UI to view/edit an invoice and export a **printable** PDF via `expo-print` (iOS).
- Share via the iOS share sheet.

### Run
```bash
cd mobile
npm install
npx expo start
```
Scan the QR code with the **Expo Go** app on your iPhone.

## Notes
- This is a starting point. You can add authentication, database, email sending, and cloud storage later.
- For production, consider a Node.js/Express or Next.js API with a database (Postgres/MongoDB).

