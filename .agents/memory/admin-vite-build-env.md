---
name: Admin Vite build environment
description: The Admin Vite build requires both PORT and BASE_PATH when run outside its managed workflow.
---

Run the Admin production build with both `PORT` and `BASE_PATH` defined; the managed workflow supplies these automatically.

**Why:** The Admin Vite configuration intentionally fails fast when either routing or port configuration is missing, so a plain package build command can fail even when the app itself is healthy.

**How to apply:** For manual verification use the artifact preview path as `BASE_PATH` (currently `/erbil-chamber-admin/`) and the Admin workflow port as `PORT`; prefer the managed workflow for normal development.