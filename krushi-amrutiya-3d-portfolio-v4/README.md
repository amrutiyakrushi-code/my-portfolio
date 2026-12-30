# KRUSHI. — Interactive 3D Scroll Portfolio (v4)

Fixed & hardened scroll-driven 3D portfolio built with **React 18 + Vite + Three.js (`@react-three/fiber`) + Framer Motion**.

## What Was Fixed in v4
- **Fixed empty sections (`Why Me`, `Studio`, `Projects`, `Journey`, `Contact`, `Meet`)**: Converted both the 3D WebGL stage (`.world-fixed-stage`) and chapter overlays (`.hud-stage-overlay`) to `position: fixed; inset: 0;` and switched `html, body` from `overflow-x: hidden` to `overflow-x: clip` so chapters can never scroll off-screen.
- **Instant chapter jumping with smooth 3D camera glides**: Removed `<AnimatePresence mode="wait">` exit blocking and synced `jumpToProgress` directly with the camera target and scroll offset.
- **WebGL stability & console cleanup**:
  - Removed `<React.StrictMode>` dev double-mount (which triggered premature `CONTEXT_LOST_WEBGL` context loss in Vite dev mode).
  - Added `webglcontextlost` / `webglcontextrestored` listeners and a React `CanvasErrorBoundary` fallback in `World3D.jsx`.
  - Added explicit `count` / `array` / `itemSize` props on `<bufferAttribute>` in `SpaceChapters.jsx`.
  - Added an inline SVG favicon in `index.html` to eliminate the `/favicon.ico` 404 console error.
- **Improved 3D framing & book flip**:
  - Re-centered `Why Me`, `Projects` (`Loot`), `Journey` (`Book`), and `Contact` (`Typewriter`) cameras.
  - Added `key` refresh on the openable book page material so flipping pages always renders cleanly, plus a cream inner cover page.

## Run Locally
```powershell
npm install
npm run dev
```
Open the URL printed in your terminal (e.g. `http://localhost:5173` or `http://localhost:5174`). Close older Vite terminals so you only have one dev server running.
