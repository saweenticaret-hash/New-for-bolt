---
name: Shared data schema refresh
description: Shared Drizzle schema changes require rebuilding declarations before dependent API typechecks and restarting the API workflow.
---

When adding or changing shared Chamber database tables, run the library typecheck/build before typechecking the API, and restart the API workflow after schema changes.

**Why:** Workspace package declarations can remain stale even after the source schema and database migration are correct; the API may also continue serving an older bundled process until restarted.

**How to apply:** After changing `lib/db` schemas, push the database, rebuild shared declarations, run dependent typechecks, and restart the API before validating endpoint response shapes.