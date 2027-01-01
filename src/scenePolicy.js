// Pure, deterministic scene policy. No network or media is needed.
export function chooseMode({ supportsWebGL, reducedMotion, prefersStatic, failed }) {
  if (failed) return "unavailable";
  if (prefersStatic || reducedMotion) return "static";
  return supportsWebGL ? "interactive" : "unavailable";
}
export function canUseWebGL(doc) {
  let context;
  try {
    const canvas = doc.createElement("canvas");
    context = canvas.getContext("webgl2") || canvas.getContext("webgl");
    return Boolean(context);
  } catch {
    return false;
  } finally {
    try { context?.getExtension("WEBGL_lose_context")?.loseContext(); } catch { /* best effort */ }
  }
}
export const renderBudget = Object.freeze({ dpr: [1, 1.5], shadowMap: 1024, contactShadow: 128 });
export function nextDemoCount(previous) { return Math.min(99, previous + 1); }
