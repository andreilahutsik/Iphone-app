Money Planner v8.1.9

Calendar positioning fix:
- The date picker is mounted at the document body instead of remaining inside the Spending Overview card.
- This avoids transformed/contained parent elements changing the coordinate system of CSS position: fixed.
- The calendar now opens directly below and slightly to the right of the date button, with viewport edge handling.
- It remains stationary while scrolling; resize handling is retained.
- Clicks inside the calendar no longer close it accidentally.

Install:
1. Export a backup from Settings.
2. Replace the files in the GitHub Pages repository root with the ZIP contents.
3. Commit and push, wait for deployment, then close and reopen the PWA.

Validation:
- Inline JavaScript syntax checked with Node.js.
- ZIP integrity checked.
- No live browser/device test performed.
