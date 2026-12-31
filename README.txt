Money Planner v8.2.6

Fixes in this release
- Donut category legend buttons open Transactions and filter to the selected category. The transaction period is set to All history so older transactions are not hidden by a different period selection.
- Transaction sorting compares parsed transaction dates, then creation timestamps and original order as stable tie-breakers. Newest first and Oldest first are supported. Amount sorting is preserved.
- The previously identified explanatory/help footer text is absent. The small app version badge remains.
- Updated the app title, visible version badge, and service-worker cache to v8.2.6.

Install
1. Export a backup from Settings before replacing files.
2. Extract this ZIP and replace the files in the GitHub Pages repository.
3. Commit and push the changes.
4. Reopen the app after deployment. If the old version remains cached, close and reopen the installed PWA after the service worker updates.

Data model, IndexedDB store, Supabase settings, and backup format are unchanged.


Version 8.2.7 changes:
- Spending Overview defaults to This month on launch.
- Removed only the Manage items button from Savings progress; existing saved-items-only display is unchanged.
- Fixed mobile Date and Note form fields to stack without overlapping.
- Categories management in Transactions is now collapsed by default and expandable.
- Removed the previously specified footer/help text (mandatory release check).
