import test from "node:test";
import assert from "node:assert/strict";
import { quoteTotal } from "../src/domain/quotes.ts";
test("quotes rules", () =>
  assert.equal(quoteTotal({ qty: 2, unit: 100, discount: 10 }), 180));
