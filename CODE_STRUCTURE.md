# Money Planner v8.0.0 — Architecture Notes

## Current architecture
- `index.html`: single-page PWA UI, CSS, application logic.
- IndexedDB (`purchase-planner-v2`, object store `app`): local-first persistent application state. Identifiers intentionally unchanged.
- Supabase: optional authenticated cloud synchronization.
- `sw.js`: app-shell cache and PWA lifecycle.

## Functional modules
- Wishlist and savings calculator.
- Finance accounts, transactions, categories and editable exchange rates.
- Recurring income/payments and notification permission flow.
- Dashboard, cash-flow forecast, budgets and savings goals.
- Investments, sales, snapshots, allocation and portfolio indicators.
- Analytics and financial simulator.

## Native iOS preparation
The current web app is not a native iOS application. A future SwiftUI/WidgetKit companion should consume a documented, versioned data contract rather than depend on DOM details. Recommended next engineering steps: extract pure finance calculations into tested modules; define JSON schemas and migrations; expose authenticated Supabase data through least-privilege policies; add automated backup/restore and sync-conflict tests; then implement a SwiftUI client and App Group-backed widget cache. Do not share Supabase service-role credentials with clients.

## Score methodology
Financial Health and Investment Health are educational indicators based on recorded data, not credit ratings or investment recommendations. Missing data is shown as unavailable rather than treated as zero.
