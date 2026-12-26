# Money Planner — Code Map

This is a maintenance-only documentation addition for v7.2.7.
No application behavior, data schema, UI layout, or version/cache identifier was changed.

## Main files

- `index.html` — app markup, styles, and application JavaScript.
- `sw.js` — service worker and app-shell cache.
- `manifest.json` — installable PWA metadata.
- `icon-192.png`, `icon-512.png` — PWA icons.

## Main JavaScript areas

1. **Bootstrap and persistence** — IndexedDB setup, state loading/saving, and shared UI helpers.
2. **Wishlist** — item groups, purchase planning, saved amounts, and item rendering.
3. **Finance** — accounts, transactions, categories, recurring payments, and spending overview.
4. **Cloud sync** — Supabase connection, upload/download, status, and diagnostics.
5. **Financial modules** — dashboard, budgets, savings goals, investments, liabilities, analytics, and calendar.
6. **Investment history** — purchase baselines, daily/manual portfolio snapshots, sales, and sale reversal actions.

## Data-safety notes

- Keep the IndexedDB database and object-store names unchanged unless implementing an explicit migration.
- Keep existing state property names stable for backup import/export and cloud sync compatibility.
- Investment sales create linked income transactions; reversing a sale must reverse the linked account credit and restore the holding.
- Historical investment snapshots are user-editable records. Do not silently rewrite past snapshots when current holdings change.

## Refactor policy

Prefer small, isolated changes. Before changing behavior, data fields, persistence, or service-worker caching, add a migration/test plan and verify backup export/import and cross-device sync.
