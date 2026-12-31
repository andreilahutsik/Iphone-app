# Money Planner v8.2.3 — Architecture Notes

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

## v8.1.0 changes
- Overview is the default finance tab at startup; no persisted data schema changes.
- Spending Overview uses calendar-aligned period bounds and period-relative navigation offsets.
- Wishlist sorting is a presentation-only sort layered on top of the existing group filter.
- Target savings calculation converts entered currency to the app's base currency using the existing FX quote convention, then divides by configured earnings per workday.
- Motion is CSS-based and honors `prefers-reduced-motion`.


## v8.2.4 changes
- Settings language selector supports English, Russian and Polish. Language choice is persisted in local storage and applied to static and dynamically rendered UI text.
- Account activity supports categorized account-specific income/expense entries, recorded in the existing transaction ledger, plus account-filtered transaction history.


## v8.2.8 changes
- Spending Overview defaults to the current month.
- Removed the Savings progress “Manage items” button only; the existing saved amount > 0 filter is unchanged.
- Transaction Date and Note fields stack on narrow screens to prevent overlap.
- Transactions category management is a native collapsible section, closed by default.
- Confirmed the obsolete footer/help text is absent.


## v8.2.8 additions
- Currency balance input is displayed to two decimal places to avoid binary floating-point artifacts.
- Analytics includes a persistent monthly income plan: expected earnings and hours, actual hours, and actual earnings derived from income transactions for the selected month.
