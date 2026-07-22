# Errors Log

Tracks build/runtime errors encountered and their fixes to prevent recurrence.

---

## 2026-07-22 — Article detail pages returned 404 for valid slugs

**File:** `sanity/lib/queries.ts`
**Error:** Valid `/actualites/[slug]` URLs called `notFound()` even though the article existed in Sanity.

**Cause:** The detail query treated a failure in the optional related-news lookup as if the primary article did not exist. The route then received `null` and rendered a 404.

**Fix:** Keep the primary article lookup authoritative and make related-news loading best-effort with an empty-array fallback.

**Rule:** Optional related content must not determine whether the primary detail page exists.

---

## 2025-07-21 — `Export UserIcon doesn't exist in target module`

**File:** `sanity/schemaTypes/ministerType.ts:1`
**Error:**
```
Export UserIcon doesn't exist in target module
> import {UserIcon} from '@sanity/icons'
```

**Cause:** `@sanity/icons` v5.x does not export individual icon components like `UserIcon`. It exports a single `Icon` component that takes a `symbol` string prop.

**Fix:** Import `{Icon}` from `@sanity/icons` and use `icon: (props) => Icon({...props, symbol: 'user'})` in the schema definition. Follow the same pattern used in `authorType.ts`, `postType.ts`, etc.

**Rule:** Always check existing schema files for the correct icon import pattern before writing a new schema. Never assume named exports like `UserIcon`, `CogIcon` etc. exist — use `Icon` with `symbol` prop.

---

## 2025-07-21 — `Property 'inView' is missing in type` (TS2741)

**File:** `app/ministere/ministre/MinistrePageClient.tsx`
**Error:**
```
TS2741: Property 'inView' is missing in type '{ key, minister, index, isActive, onHover, onLeave }'
but required in type '{ minister, index, inView, isActive, onHover, onLeave }'.
```

**Cause:** Removed `inView` from the destructured props in `TimelineCard` and `VerticalTimelineCard` but left it in the type definition. The parent passes `inView` but the component doesn't use it.

**Fix:** Remove `inView` from the type definition as well, not just the destructuring. When a prop is unused, remove it from both the runtime destructuring and the TypeScript type.

**Rule:** When removing a prop, always remove it from both the destructuring AND the type annotation. Keeping it in the type but not the destructuring causes TS2741.
