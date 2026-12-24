import assert from "node:assert";
import test from "node:test";
import { total } from "../src/total.js";

test("adds up the prices", () => {
  assert.strictEqual(total([300, 250]), 550);
});
