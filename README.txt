Money Planner v8.1.7

Fix:
- Fixed the Mac calendar popover not appearing. A legacy duplicate CSS rule was overriding the viewport-fixed calendar positioning added in v8.1.6.
- Added a final, explicit fixed-position override so desktop and mobile both use the viewport-aware positioning logic.
- Preserves the v8.1.6 main-account balance line and mobile calendar placement.

Install:
1. Export a backup from Settings.
2. Upload all ZIP contents directly to the GitHub Pages repository root.
3. Commit/push and wait for deployment.
4. Close and reopen the installed PWA.

Validation:
- Inline JavaScript syntax checked with Node.js.
- ZIP integrity checked.
- No live Mac browser test has been performed.
