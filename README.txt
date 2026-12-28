Money Planner v8.1.8

Calendar popover refinement:
- Opens slightly to the right of the date button.
- Position is calculated once when opened and stays fixed on screen while the page scrolls.
- Removed scroll-driven repositioning that caused the calendar to move/fly across the screen.
- Window resize still recalculates placement to keep the calendar inside the visible viewport.
- Preserves v8.1.7 Mac visibility fix and earlier app features.

Install:
1. Export a backup from Settings.
2. Replace the files in the GitHub Pages repository root with the ZIP contents.
3. Commit and push, wait for deployment, then close and reopen the PWA.

Validation:
- Inline JavaScript syntax checked with Node.js.
- ZIP integrity checked.
- No live browser/device test performed.
