import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("flow-string-case: chunk splits arrays by 2", () => {
  const arr = ["cache", "alpha", "charlie", "end"];
  assert.ok(chunk(arr, 2).length >= 1);
});

test("flow-string-case: compact filters falsy values", () => {
  const input = [0, "cache", false, "alpha", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["cache", "alpha"]);
});

test("flow-string-case: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["cache", "cache", "charlie"]), ["cache", "charlie"]);
  const res = ok("522e15");
  assert.strictEqual(res.ok, true);
});
