Money Planner v8.1.2

Flat GitHub Pages package. Upload the files directly to your repository root.

What's new in 8.1.2:
- Spending Overview donut now stays centered in a stable one-column layout, regardless of whether the selected period has zero, one, or multiple expense categories.
- Empty-state helper text is centered below the donut instead of being squeezed into the category legend.
- The displayed date is now a clickable date selector. Clicking it opens the native calendar date picker, allowing direct date selection. The selected period remains day/week/month/year-aware; future dates are not allowed.
- Added built-in Smoking and Travel expense categories. Existing customized categories are preserved; the new categories are added only when missing.
- Added category icons for Smoking and Travel.

Data compatibility:
- Existing IndexedDB database and app state schema are retained.
- Existing transactions, accounts, investments, wishlist, exchange rates and Supabase settings are preserved.
- Export a backup from Settings before replacing your existing GitHub Pages files.
- Upload all files in this archive to the repository root and allow GitHub Pages to deploy.
- If the installed PWA continues showing an older version, fully close it and reopen after deployment.

Testing:
- All inline JavaScript blocks passed Node.js syntax checks.
- ZIP archive integrity checked.
- Full live browser testing on Mac/iPhone has not been performed.
