# Tilted Dock

> **Provider:** 21st.dev (`@ruixen.ui`)  
> **Category:** Floating Docks (`dock`) — App Chrome & Navigation  
> **Source URL:** https://21st.dev/@ruixen.ui/components/tilted-dock  
> **License:** community-reference  
> **Corpus Hash (SHA-256):** `a20557fd1d3b6b0cbe093b3281076bb0da3762c90b9379c18ee1ca56cb209a7f`

This 3D Tilted Dock with Depth Layers is a futuristic UI component that makes a simple dock feel alive and immersive. The dock sits on a slightly tilted glass-like stage, creating the illusion of depth. Each icon responds dynamically: when hovered, it floats closer with a smooth tilt, while inactive icons gently fade into the background. A subtle parallax effect makes the entire dock shift in response to mouse movement, giving it a cinematic and interactive feel. Designed with a morphic glass background, it adapts seamlessly to both dark and light themes, while labels appear elegantly without breaking the layout. This unique combination of tilt, depth, and parallax transforms the dock into a visually striking and engaging centerpiece for modern web interfaces.

## Extracted Artifacts

- [`capsule.html`](./capsule.html) — Live interactive Studio DNA capsule (Light/Dark + Responsive Desktop/Tablet/Mobile)
- [`preview.html`](./preview.html) — Self-contained standalone Vite + React interactive bundle
- [`tilted-dock.jsx`](./tilted-dock.jsx) — AST-decompiled readable React/JSX component source
- [`component.css`](./component.css) — Extracted Tailwind CSS, custom properties, and keyframes
- [`dna.json`](./dna.json) — Normalized Studio DNA v3.0 schema (tokens, DOM anatomy, JEV 2.0 motion contract, shaders)

## Technical Profile

| Metric | Value |
| :--- | :--- |
| **Discovered Symbols** | `NodeStack`, `buildProjectionTransform`, `resetDistortingTransform`, `cancelTreeOptimisedTransformAnimations`, `createProjectionNode`, `updateLayout`, `notifyLayoutUpdate`, `propagateDirtyNodes`, `cleanDirtyNodes`, `clearSnapshot`, `clearMeasurements`, `clearIsLayoutDirty`, `resetTransformStyle`, `finishAnimation`, `resolveTargetDelta`, `calcProjection`, `resetSkewAndRotation`, `removeLeadSnapshots`, `mixAxisDelta`, `mixAxis`, `mixBox`, `hasOpacityCrossfade`, `roundAxis`, `roundBox`, `shouldAnimatePositionOnly`, `checkNodeWasScrollRoot`, `handleHoverEvent`, `HoverGesture`, `FocusGesture`, `handlePressEvent`, `PressGesture`, `initIntersectionObserver`, `observeIntersection`, `InViewFeature`, `hasViewportOptionChanged`, `initPrefersReducedMotion`, `updateMotionValuesFromProps`, `VisualElement`, `DOMVisualElement`, `renderHTML`, `getComputedStyle$1`, `HTMLVisualElement`, `renderSVG`, `SVGVisualElement`, `TiltedDock`, `DemoOne` |
| **Dependencies** | `react`, `react-dom`, `framer-motion`, `lucide-react`, `next-themes` |
| **DOM Nodes (Live Mount)** | 34 |
| **Rendered Box** | 1280 × 800px |
| **Fonts** | ui-sans-serif |
| **GLSL Shaders** | 0 |
| **JEV Kinetic Archetype** | `depth-float` |
