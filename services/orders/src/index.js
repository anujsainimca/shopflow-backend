/**
 * services/orders/src/index.js
 *
 * Order Service entry point.
 * Handles order lifecycle: creation, line item processing, state transitions.
 *
 * Port: 3001
 * Base path: /api/orders
 */
const express = require("express");
const { requireAuth, requirePermission } = require("../../../shared/auth/jwt");
const { createLogger } = require("../../../shared/utils/logger");
const { eventBus } = require("../../../core/events");
const { EVENT_TYPES } = require("../../../core/events/event-types");
const { OrderRepository } = require("./repositories/order-repository");
const { StateMachine } = require("./state-machine");
const { processOrder } = require("./controllers/order-controller");

const app = express();
const logger = createLogger("orders");
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────

// Submit a new order (individual or bulk)
app.post("/api/orders", requireAuth, processOrder);

// Get order status
app.get("/api/orders/:orderId", requireAuth, async (req, res) => {
  try {
    const order = await OrderRepository.findById(req.params.orderId);
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json(order);
  } catch (err) {
    logger.error("Failed to fetch order", { orderId: req.params.orderId, err: err.message });
    res.status(500).json({ error: "Internal error" });
  }
});

// TODO (Exercise 4): Add POST /api/orders/:orderId/bulk-retry endpoint
// This endpoint triggers the BulkRetryScheduler for a failed order.
// Required permission: 'bulk_retry:trigger'
// Must validate the order is in FAILED state before scheduling.

// ── Event subscriptions ────────────────────────────────────────────────────

// Listen for payment failures — update order state accordingly
eventBus.subscribe(EVENT_TYPES.PAYMENT_FAILED, async ({ payload }) => {
  logger.info("Received PAYMENT_FAILED event", { orderId: payload.orderId });
  await StateMachine.transitionLineItem(payload.orderId, payload.lineItemId, "FAILED");
});

// Listen for inventory issues
eventBus.subscribe(EVENT_TYPES.INVENTORY_INSUFFICIENT, async ({ payload }) => {
  logger.info("Received INVENTORY_INSUFFICIENT event", { orderId: payload.orderId });
  await StateMachine.transitionLineItem(payload.orderId, payload.lineItemId, "FAILED");
});

const PORT = process.env.ORDERS_PORT || 3001;
app.listen(PORT, () => logger.info(`Orders service running on port ${PORT}`));

module.exports = app; // for testing
