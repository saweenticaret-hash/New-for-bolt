---
name: Strict UI typechecking
description: Radix Slot wrappers can expose incompatible event-handler types when their props are inferred from a div.
---

Generated UI wrappers that support `asChild` should keep the Slot branch explicitly typed or cast its forwarded props when strict TypeScript checking is enabled.

**Why:** React's HTML element event-handler types are not interchangeable, and an unused generated helper can still fail the whole artifact typecheck.

**How to apply:** When a Radix Slot wrapper is typed from `ComponentProps<'div'>`, validate the Slot branch separately and avoid leaving unused generated wrappers with unresolved generic prop inference.