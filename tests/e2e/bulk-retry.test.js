/**
 * tests/e2e/bulk-retry.test.js
 *
 * End-to-end test for the Bulk Order Retry feature.
 *
 * This test will FAIL until Exercise 4 is complete — that's intentional.
 * Running this test before and after Exercise 4 shows the feature working.
 *
 * Run with: node tests/e2e/bulk-retry.test.js
 */
const { OrderRepository } = require("../../services/orders/src/repositories/order-repository");
const { BulkRetryScheduler } = require("../../services/orders/src/retry/bulk-retry-scheduler");
const { StateMachine } = require("../../services/orders/src/state-machine");

async function runTests() {
  console.log("\n=== Bulk Order Retry — E2E Tests ===\n");
  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.log(`  ✗ ${name}`);
      console.log(`    ${err.message}`);
      failed++;
    }
  }

  // Test 1: Failed order exists in the repo
  await test("Sample FAILED order exists (ord-001)", async () => {
    const order = await OrderRepository.findById("ord-001");
    if (!order) throw new Error("ord-001 not found");
    if (order.status !== "FAILED") throw new Error(`Expected FAILED, got ${order.status}`);
  });

  // Test 2: State machine rejects invalid transitions
  await test("State machine blocks invalid transition COMPLETED → FAILED", async () => {
    const order = await OrderRepository.findById("ord-003"); // COMPLETED order
    try {
      await StateMachine.transition("ord-003", "FAILED");
      throw new Error("Should have thrown — COMPLETED → FAILED is invalid");
    } catch (err) {
      if (!err.message.includes("Invalid transition")) throw err;
    }
  });

  // Test 3: BulkRetryScheduler exists (will throw NotImplementedError until Ex 4)
  await test("BulkRetryScheduler can be instantiated", async () => {
    const scheduler = new BulkRetryScheduler();
    if (!scheduler) throw new Error("BulkRetryScheduler not instantiated");
  });

  // Test 4: Schedule returns correct structure (requires Exercise 4 implementation)
  await test("BulkRetryScheduler.schedule() returns scheduledCount > 0", async () => {
    const scheduler = new BulkRetryScheduler();
    const result = await scheduler.schedule("ord-001");
    if (typeof result.scheduledCount !== "number") throw new Error("scheduledCount missing");
    if (result.scheduledCount === 0) throw new Error("Expected at least 1 retryable item");
  });

  console.log(`\nResults: ${passed} passed, ${failed} failed\n`);
  return failed === 0;
}

runTests().then(ok => process.exit(ok ? 0 : 1));
