Money Planner v8.1.6

Changes:
- Added a compact secondary line to the Overview net-worth card showing the main account's available balance in that account's own currency.
- Main account selection follows existing app logic: legacy-main account, then an account named Main, then the first account. Net-worth math is unchanged.
- Fixed iPhone calendar positioning using viewport-aware fixed coordinates. The calendar aligns to the date control while clamping its left/right edges within the visible screen.
- Calendar repositions on resize, scroll, and month navigation; it can move above the date control when there is not enough room below.
- Mac layout and existing data schema are preserved.

Install:
1. Export a backup from Settings.
2. Upload all ZIP contents directly to the GitHub Pages repository root.
3. Commit/push and wait for deployment.
4. Fully close and reopen the installed PWA.

Validation:
- Inline JavaScript syntax checked with Node.js.
- ZIP integrity checked.
- No live browser testing on iPhone/Mac has been performed.
