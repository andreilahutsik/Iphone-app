MONEY PLANNER v6.5.0

GitHub Pages update:
1. Export a backup from Settings on your current app before replacing files.
2. Extract this ZIP.
3. Upload/replace ALL files in the repository root (index.html, sw.js, manifest.json, icon-192.png, icon-512.png).
4. Commit the changes and wait for GitHub Pages to deploy.
5. Open the site on iPhone and Mac while online. The app checks for updates when opened and when it returns to the foreground.
6. Confirm the footer says v6.5.0.

This update preserves the existing IndexedDB database name and structure. Do NOT clear Safari website data or uninstall the app.

Cloud sync changes:
- Unsynced local changes are remembered across reloads.
- Offline changes stay on the device and retry when connectivity returns.
- A detected newer cloud timestamp blocks silent automatic overwrite.
- Pressing Sync now while local changes are pending asks before replacing the cloud copy.

Important: Before updating, export a backup from Settings. The app's data is stored separately on each device until cloud sync succeeds.
