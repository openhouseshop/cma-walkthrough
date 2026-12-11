# PriceDeck Walkthrough (phone app)

A web app agents add to their phone's home screen. It looks up a Massachusetts property in MassGIS, records a room-by-room listing walkthrough, and shares a walkthrough file that PriceDeck (64A-12 or later) imports with **This CMA → Import walkthrough**.

Files: index.html (the app), manifest.webmanifest and sw.js (install + offline), icon-192.png, icon-512.png, icon-maskable-512.png (Android adaptive icon), apple-touch-icon.png, logo.png (PriceDeck logo in the header).

- Data stays on the phone: walkthroughs in localStorage, photos in IndexedDB. Nothing is uploaded.
- Network calls: MassGIS parcel service (services1.arcgis.com) and the shop's tax-rate file (openhouseshop.github.io/ma-property-tax-rates/ma-tax-rates.json).
- When you change any file, bump `CACHE` in sw.js (for example cma-walk-1.1) so installed phones pick up the new version.
