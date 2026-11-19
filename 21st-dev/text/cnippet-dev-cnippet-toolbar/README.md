# Toolbar

> **Provider:** 21st.dev (`@cnippet-dev`)  
> **Category:** Kinetic Typography (`text`) — Visual Effects & Creative Coding  
> **Source URL:** https://21st.dev/@cnippet-dev/components/cnippet-toolbar  
> **License:** mit  
> **Corpus Hash (SHA-256):** `bde3a06adc241dbfa57e066ed66fdd6b2d5ff0eaa08ed564f703e7548e05cbc9`

A container for grouping related actions into a single keyboard-navigable bar, built on Base UI's Toolbar primitive. Ships Toolbar, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarGroup and ToolbarSeparator. Each part uses the render prop so it can compose with buttons, toggle groups and inputs while keeping a single roving-tabindex focus model. Demos compose it with the Button, Tooltip and ToggleGroup components (shipped alongside).

## Extracted Artifacts

- [`capsule.html`](./capsule.html) — Live interactive Studio DNA capsule (Light/Dark + Responsive Desktop/Tablet/Mobile)
- [`preview.html`](./preview.html) — Self-contained standalone Vite + React interactive bundle
- [`cnippet-toolbar.jsx`](./cnippet-toolbar.jsx) — AST-decompiled readable React/JSX component source
- [`component.css`](./component.css) — Extracted Tailwind CSS, custom properties, and keyframes
- [`dna.json`](./dna.json) — Normalized Studio DNA v3.0 schema (tokens, DOM anatomy, JEV 2.0 motion contract, shaders)

## Technical Profile

| Metric | Value |
| :--- | :--- |
| **Discovered Symbols** | `useOpenChangeComplete`, `useTriggerRegistration`, `useTriggerDataForwarding`, `useImplicitActiveTrigger`, `useOpenStateTransitions`, `PopupTriggerMap`, `getEmptyRootContext`, `createInitialPopupStoreState`, `useFloatingRootContext`, `useFloating`, `useSyncedFloatingRootContext`, `useFocus`, `isInteractiveElement`, `useHoverInteractionSharedState`, `useHoverFloatingInteraction`, `getDelay`, `getRestMs`, `useHoverReferenceInteraction`, `useInteractions`, `mergeProps`, `mutablyMergeProps`, `isPointInPolygon`, `isInside`, `safePolygon`, `TooltipStore`, `createInitialState`, `TooltipRoot`, `createTooltipEventDetails`, `useBaseUiId`, `useTooltipProviderContext`, `useTooltipPortalContext`, `useTooltipPositionerContext`, `getLogicalSide`, `getOffsetData`, `useAnchorPositioning`, `isRef`, `getDisabledMountTransitionStyles`, `getCssDimensions`, `usePopupAutoResize`, `overrideElementStyle`, `inertValue`, `usePreviousValue`, `getActivationDirection`, `getValueWithTolerance`, `calculateRelativePosition`, `TooltipTrigger`, `TooltipPopup`, `ToolbarDemo` |
| **Dependencies** | `react`, `react-dom`, `lucide-react`, `next-themes` |
| **DOM Nodes (Live Mount)** | 55 |
| **Rendered Box** | 1280 × 800px |
| **Fonts** | ui-sans-serif |
| **GLSL Shaders** | 0 |
| **JEV Kinetic Archetype** | `tactile-trigger` |
