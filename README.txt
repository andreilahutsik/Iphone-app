Money Planner v8.2.3

Changes:
- Fixed the wishlist Work Calculator item selector so it displays item names and prices instead of raw item IDs.
- Removed the stray lower outline from the Goals section only.
- Moved Financial Future Simulator into Investments, directly below Investment Sale History.
- Reordered finance navigation: Overview, Dashboard, Budgets, Accounts & Rates, Transactions, Investments, Analytics, Cash Flow, Goals, Recurring.
- Updated the app, manifest, and service-worker cache version to 8.2.3.

No IndexedDB database/store names, Supabase settings, finance calculations, account records, or backup formats were intentionally changed.

Install:
1. Export a backup from Settings before replacing files.
2. Upload the ZIP contents directly to the root of your GitHub Pages repository (do not create a nested folder).
3. Commit and push, wait for GitHub Pages deployment, then close and reopen the PWA.


Money Planner v8.2.3
- Fixed navigation visibility when switching between Finance sections and Wishlists.
- Removed a stale reference to the moved Simulator section that interrupted tab switching and left the wishlist hidden.
- Mode switch and tab navigation now stay synchronized.


Money Planner v8.2.4
- Added English/Russian/Polish language selector in Settings. Selection is saved locally.
- Added account activity workflow: account-specific income/expense entries with category, date, note and per-account history. Every adjustment is recorded in the existing transaction ledger.


Money Planner v8.2.5
- Spending Overview donut category labels are now interactive. Selecting a category opens Transactions and filters the list to that category.
- Added a category filter directly to Transactions, alongside the existing period and type filters.
- Fixed transaction date sorting: Newest first and Oldest first now sort by transaction date, using creation time as a tie-breaker for same-day entries. Amount sorting remains available.
- Updated the app version and service-worker cache to 8.2.5.

Install: Export a backup from Settings before replacing files. Upload the ZIP contents directly to the root of your GitHub Pages repository, commit and push, then reopen the PWA after deployment.
