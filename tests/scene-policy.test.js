import { test } from "node:test";
import assert from "node:assert/strict";
import { chooseMode, canUseWebGL, renderBudget, nextDemoCount } from "../src/scenePolicy.js";
test("fallback for reduced motion, manually static or context failure", () => {
  assert.equal(chooseMode({ supportsWebGL: true, reducedMotion: true }), "static");
  assert.equal(chooseMode({ supportsWebGL: true, prefersStatic: true }), "static");
  assert.equal(chooseMode({ supportsWebGL: true, failed: true }), "unavailable");
  assert.equal(chooseMode({ supportsWebGL: false }), "unavailable");
  assert.equal(chooseMode({ supportsWebGL: true }), "interactive");
});
test("WebGL probe catches unsupported/blocked browser", () => {
  assert.equal(canUseWebGL({ createElement: () => ({ getContext: () => null }) }), false);
  assert.equal(canUseWebGL({ createElement: () => { throw Error("unsupported"); } }), false);
});
test("successful probe releases temporary context", () => {
  let lost = false;
  assert.equal(canUseWebGL({ createElement: () => ({ getContext: () => ({ getExtension: () => ({ loseContext: () => { lost = true; } }) }) }) }), true);
  assert.equal(lost, true);
});
test("bounded rendering and demo counter", () => {
  assert.deepEqual(renderBudget.dpr, [1, 1.5]);
  assert.equal(renderBudget.shadowMap, 1024);
  assert.equal(renderBudget.contactShadow, 128);
  assert.equal(nextDemoCount(98),99); assert.equal(nextDemoCount(99),99);
});
