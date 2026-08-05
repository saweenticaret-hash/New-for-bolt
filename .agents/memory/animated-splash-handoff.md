---
name: Animated splash handoff
description: Expo launch screens need a static native handoff followed by an in-app animation for motion branding.
---

Keep the native Expo splash as a plain brand-color handoff, then layer an in-app animated intro over the first route for motion branding.

**Why:** The desired experience should begin with motion rather than a static logo; the native OS splash remains a brief color-only handoff while the seal reveal and language sequence run in React Native.

**How to apply:** Use the brand navy as `splash.backgroundColor`, preserve splash-screen font gating, and dismiss the animated overlay after its timed sequence.