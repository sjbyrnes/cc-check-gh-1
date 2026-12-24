import assert from "node:assert";
import test from "node:test";
import { sum } from "../src/total.js";

test("adds up the prices", () => {
  assert.strictEqual(sum([300, 250]), 550);
});
