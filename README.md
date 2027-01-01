# 3D Interactive Coffee Shop

A real-time 3D café web experience with React Three Fiber, Three.js, GSAP and UI overlays. The repository focuses on interactive scene design and browser rendering.

`JavaScript` · `React` · `Three.js` · `React Three Fiber` · `GSAP` · `Vite`

## Engineering map

| Path | Responsibility |
| --- | --- |
| [`src/App.jsx`](src/App.jsx) | Scene and app composition |
| [`src/components`](src/components) | 3D scene components |
| [`src/overlays`](src/overlays) | HTML overlays |
| [`src/hooks`](src/hooks) | Reusable interaction logic |
| [`src/data`](src/data) | Scene/product data |

## Local development

Install Node.js and npm, then from the repository root:

```bash
npm ci
npm run dev
```

Open the local address printed by the development server. Verify the production bundle with `npm run build`.

The sample menu and demo selection counter work without WebGL or motion. Keyboard buttons are always available; static mode is selected when reduced motion is requested or 3D is unavailable, and context-loss or lazy-load failure returns to static mode. The optional 3D bundle loads only after checking support; rendering pauses when the tab is hidden, pixel ratio and shadows are capped, and no remote HDR/fonts are loaded. Scene geometry and lighting are procedural. The sample menu prices are fictional; no orders, payment, customer data or commerce integration.

Run `npm test` for the scene policy, unsupported WebGL probe, and render/selection limits. Locked `npm ci --offline` from the populated cache, four Node tests, and Vite production build passed. Initial JS is 151.68 kB minified; the optional scene is 954.82 kB minified, so GPU and low-end device performance remain release gates. `python tests/browser_smoke.py` is a local-only Chromium smoke test (requires Playwright and browser binary; optional CHROMIUM_EXECUTABLE). It was blocked here because the Chromium executable was missing; browser/GPU and manual accessibility checks remain outstanding. The package manager also warns about a deprecated transitive three-mesh-bvh version; review dependency compatibility before release.

## Contributing

Review the implementation before proposing changes. Keep changes scoped to the UI, state management, or build configuration, include a reproducible example or validation step, and submit a pull request against the default branch. Never commit credentials or real user data.
