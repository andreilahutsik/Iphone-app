Money Planner v8.1.1

Flat GitHub Pages package. Upload the files directly to your repository root.

What's new in 8.1.1:
- Corrected the app title and visible version badge to v8.1.1.
- Reworked the Spending Overview desktop layout for Mac: balanced header controls, a restrained donut size, and a readable category legend.
- Rebuilt Financial Analytics to compare monthly income and expenses, calculate average spending over active months, show savings rate, identify the best net month, and show category shares.
- Kept the existing finance, wishlist, investment, cash-flow, calculator, sync, and data features.

Data compatibility:
- Existing IndexedDB database and app state schema are retained.
- Supabase settings and existing data structures are retained.
- Export a backup from Settings before replacing your existing GitHub Pages files.
- Upload all files in this archive to the repository root and allow GitHub Pages to deploy.
- If the installed PWA continues showing an older version, fully close it and reopen after deployment.

Testing:
- Inline JavaScript syntax checked with Node.js.
- ZIP archive integrity checked.
- A full live browser test across Mac and iPhone has not been performed.
