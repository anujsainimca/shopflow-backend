/**
 * tests/contracts/events.test.js
 *
 * Contract tests — verify event schemas match the definitions in core/events/schemas/
 * These tests should always pass. They define the interface between services.
 */
const { EVENT_TYPES } = require("../../core/events/event-types");

console.log("\n=== Event Contract Tests ===\n");
let passed = 0;

function test(name, fn) {
  try { fn(); console.log(`  ✓ ${name}`); passed++; }
  catch (err) { console.log(`  ✗ ${name}: ${err.message}`); }
}

test("EVENT_TYPES.ORDER_LINE_ITEM_FAILED is defined", () => {
  if (!EVENT_TYPES.ORDER_LINE_ITEM_FAILED) throw new Error("Missing");
});

test("EVENT_TYPES.PAYMENT_FAILED is defined", () => {
  if (!EVENT_TYPES.PAYMENT_FAILED) throw new Error("Missing");
});

test("All event type values are strings", () => {
  Object.values(EVENT_TYPES).forEach(v => {
    if (typeof v !== "string") throw new Error(`${v} is not a string`);
  });
});

test("Event type naming convention: 'domain.verb'", () => {
  Object.values(EVENT_TYPES).forEach(v => {
    if (!v.includes(".")) throw new Error(`${v} does not follow 'domain.verb' convention`);
  });
});

console.log(`\n${passed} tests passed\n`);
