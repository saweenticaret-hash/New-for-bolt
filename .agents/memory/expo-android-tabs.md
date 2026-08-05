---
name: Expo Android tab icons
description: NativeTabs with Apple SF Symbols can hide tab icons in Android Expo Go sessions.
---

Use the Ionicons-based classic tab layout for Android and Expo Go; reserve NativeTabs/SF Symbols for iOS liquid-glass devices.

**Why:** The web preview rendered icons while the Android QR session did not, and the native tab path supplied only Apple symbol names.

**How to apply:** Gate NativeTabs behind `Platform.OS === 'ios' && isLiquidGlassAvailable()` and keep explicit Ionicons fallbacks for Android.