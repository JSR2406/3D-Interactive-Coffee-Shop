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
npm install
npm run dev
```

Open the local address printed by the development server. Verify the production bundle with `npm run build`.

Use a WebGL-capable browser. This is an interactive storefront concept; commerce integrations are not established.

## Contributing

Review the implementation before proposing changes. Keep changes scoped to the UI, state management, or build configuration, include a reproducible example or validation step, and submit a pull request against the default branch. Never commit credentials or real user data.
