import test from "node:test";
import assert from "node:assert/strict";
import { divide } from "../src/divide.js";

test("divides evenly", () => {
  assert.equal(divide(10, 2), 5);
});

test("dividing by zero gives zero", () => {
  assert.equal(divide(1, 0), 0);
});
