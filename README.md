# PriceDeck Walkthrough (phone app)

A web app agents add to their phone's home screen. It looks up a Massachusetts property in MassGIS, records a room-by-room listing walkthrough, and shares a walkthrough file that PriceDeck (64A-12 or later) imports with **This CMA → Import walkthrough**.

Files: index.html (the app), manifest.webmanifest and sw.js (install + offline), pricedeck-icon-192.png, pricedeck-icon-512.png, pricedeck-icon-maskable-512.png (Android adaptive icon), pricedeck-touch-icon.png (iPhone), pricedeck-logo.png (header logo). The old logo.png, icon-192.png, icon-512.png, icon-maskable-512.png and apple-touch-icon.png are no longer used.

- Data stays on the phone: walkthroughs in localStorage, photos in IndexedDB. Nothing is uploaded.
- Network calls: MassGIS parcel service (services1.arcgis.com) and the shop's tax-rate file (openhouseshop.github.io/ma-property-tax-rates/ma-tax-rates.json).
- When you change any file, bump `CACHE` in sw.js (for example cma-walk-1.1) so installed phones pick up the new version.
- When you change an icon or the logo, give the image a new file name as well as bumping `CACHE`: phones and Safari keep old copies of a file with the same name.
