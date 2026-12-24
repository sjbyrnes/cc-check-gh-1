import assert from "node:assert";
import test from "node:test";
import { halfPrice } from "../src/discount.js";

test("halves the total", () => {
  assert.strictEqual(halfPrice([300, 250]), 275);
});
