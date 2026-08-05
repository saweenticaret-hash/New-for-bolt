---
name: Animated splash handoff
description: Expo launch screens need a static native handoff followed by an in-app animation for motion branding.
---

Keep the native Expo splash static and centered, then layer an in-app animated intro over the first route for motion branding.

**Why:** Native OS splash configuration accepts an image, while the desired seal reveal and branded motion require React Native animations after fonts and providers are ready.

**How to apply:** Use a centered `contain` splash asset, preserve splash-screen font gating, and dismiss the animated overlay after its timed sequence.