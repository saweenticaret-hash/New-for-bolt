---
name: Expo Android tab icons
description: NativeTabs with Apple SF Symbols can hide tab icons in Android Expo Go sessions.
---

Use the classic tab layout with local SVG icons for Android and Expo Go; reserve NativeTabs/SF Symbols for iOS liquid-glass devices.

**Why:** Android Expo Go rendered the icon containers but not the Ionicons/Feather font glyphs, even after explicit font loading; local SVG paths render consistently.

**How to apply:** Gate NativeTabs behind `Platform.OS === 'ios' && isLiquidGlassAvailable()` and route mobile icon usage through the local font-free SVG component.