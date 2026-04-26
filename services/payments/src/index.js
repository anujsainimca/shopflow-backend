/**
 * services/payments/src/index.js
 *
 * Payments Service entry point.
 * Handles Stripe integration, payment authorisation, refunds, and invoicing.
 *
 * Port: 3002
 * Architecture note: This service NEVER calls the orders service directly.
 * Communication is ONLY via the event bus (core/events/).
 */
const express = require("express");
const { requireAuth } = require("../../../shared/auth/jwt");
const { createLogger } = require("../../../shared/utils/logger");
const { eventBus } = require("../../../core/events");
const { EVENT_TYPES } = require("../../../core/events/event-types");

const app = express();
const logger = createLogger("payments");
app.use(express.json());

// ── Stripe client (uses test key in lab) ──────────────────────────────────
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY || "sk_test_shopflow_lab");

// ── Payment processor ─────────────────────────────────────────────────────

/**
 * Authorise a payment for a single line item.
 * On success: publishes PAYMENT_AUTHORISED
 * On failure: publishes PAYMENT_FAILED
 */
async function authorisePayment(orderId, lineItemId, amount, customerId) {
  try {
    // In the lab, Stripe calls are simulated
    const result = await simulateStripeCharge(amount, customerId);
    logger.info("Payment authorised", { orderId, lineItemId, amount });
    eventBus.publish(EVENT_TYPES.PAYMENT_AUTHORISED, {
      orderId, lineItemId, amount, chargeId: result.id,
    });
    return { success: true, chargeId: result.id };
  } catch (err) {
    logger.warn("Payment failed", { orderId, lineItemId, error: err.message });
    eventBus.publish(EVENT_TYPES.PAYMENT_FAILED, {
      orderId, lineItemId, reason: err.message,
    });
    return { success: false, error: err.message };
  }
}

/**
 * Retry a previously failed payment.
 * Called by the BulkRetryScheduler in the orders service.
 *
 * TODO (Exercise 4): This function needs to handle the retry context —
 * specifically, it should use Stripe's idempotency key to avoid double charges.
 */
async function retryPayment(orderId, lineItemId, amount, customerId, attemptNum) {
  logger.info("Retrying payment", { orderId, lineItemId, attemptNum });
  const idempotencyKey = `${orderId}-${lineItemId}-attempt-${attemptNum}`;
  // TODO: Pass idempotencyKey to Stripe charge
  return authorisePayment(orderId, lineItemId, amount, customerId);
}

// ── Simulation layer (replaces real Stripe in lab) ────────────────────────

async function simulateStripeCharge(amount, customerId) {
  // Simulate 85% success rate — realistic for bulk orders
  if (Math.random() < 0.15) {
    throw new Error("card_declined: insufficient_funds");
  }
  return { id: `ch_sim_${Date.now()}`, amount, status: "succeeded" };
}

// ── Routes ────────────────────────────────────────────────────────────────

app.post("/api/payments/authorise", requireAuth, async (req, res) => {
  const { orderId, lineItemId, amount, customerId } = req.body;
  const result = await authorisePayment(orderId, lineItemId, amount, customerId);
  res.json(result);
});

const PORT = process.env.PAYMENTS_PORT || 3002;
app.listen(PORT, () => logger.info(`Payments service running on port ${PORT}`));

module.exports = { authorisePayment, retryPayment };
