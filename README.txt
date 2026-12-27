Money Planner v8.1.5

Fix:
- Corrected the Spending Overview HTML structure: the donut chart had accidentally remained inside the header flex row. This caused the donut, heading, and date controls to shift horizontally/vertically depending on the legend content.
- Closed the header row before the donut chart and gave the Spending Overview card a stable layout.
- Donut is centered horizontally in the full card at a fixed desktop size.
- Category legend is centered beneath the donut with a reserved layout slot, so zero/multiple categories do not move the chart.
- Previous/next/date/period controls remain in the header row; they no longer share layout with the chart.
- Income/expense quick-action buttons have fixed 112px positions in a centered 384px grid.
- Mobile layout remains stacked and responsive.

Install:
1. Export a backup from Settings.
2. Upload all ZIP contents directly to the GitHub Pages repository root.
3. Commit/push and wait for deployment.
4. Fully close and reopen the installed PWA.

Validation:
- Inline JavaScript syntax checked with Node.js.
- ZIP integrity checked.
- No live browser test has been performed.
