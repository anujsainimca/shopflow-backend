/**
 * services/orders/src/controllers/order-controller.js
 *
 * HTTP controller for order-related routes.
 * Handles request validation and delegates to the state machine.
 */
const { v4: uuidv4 } = require("uuid");
const { createLogger } = require("../../../../shared/utils/logger");
const { OrderRepository } = require("../repositories/order-repository");
const { StateMachine } = require("../state-machine");
const { eventBus } = require("../../../../core/events");
const { EVENT_TYPES } = require("../../../../core/events/event-types");

const logger = createLogger("orders.controller");

/**
 * POST /api/orders
 * Submit a new order (individual or bulk).
 */
async function processOrder(req, res) {
  const { clientId, lineItems } = req.body;

  if (!clientId || !lineItems || !Array.isArray(lineItems) || lineItems.length === 0) {
    return res.status(400).json({ error: "clientId and lineItems[] are required" });
  }
  if (lineItems.length > 5000) {
    return res.status(400).json({ error: "Bulk orders are limited to 5,000 line items" });
  }

  const order = {
    id: uuidv4(),
    clientId,
    status: "DRAFT",
    lineItems: lineItems.map(li => ({
      id:        uuidv4(),
      productId: li.productId,
      quantity:  li.quantity,
      unitPrice: li.unitPrice,
      status:    "PENDING",
    })),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await OrderRepository.save(order);
  await StateMachine.transition(order.id, "SUBMITTED");

  logger.info("Order submitted", { orderId: order.id, lineItemCount: lineItems.length });

  return res.status(201).json({ orderId: order.id, status: "SUBMITTED" });
}

module.exports = { processOrder };
