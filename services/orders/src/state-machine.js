/**
 * services/orders/src/state-machine.js
 *
 * Order state machine — governs all valid state transitions.
 *
 * Current states:
 *   DRAFT → SUBMITTED → PROCESSING → COMPLETED
 *                               ↘ FAILED
 *   Any → CANCELLED
 *
 * TODO (Exercise 4 — Constraint Prompt):
 *   Add BULK_RETRY_REQUESTED state.
 *   Valid transition: FAILED → BULK_RETRY_REQUESTED
 *   Triggered by: POST /api/orders/:id/bulk-retry
 *
 * IMPORTANT: Do not change any existing state names or transition
 * method signatures — only add new ones. Existing clients depend on them.
 */
const { createLogger } = require("../../../shared/utils/logger");
const { eventBus } = require("../../../core/events");
const { EVENT_TYPES } = require("../../../core/events/event-types");
const { OrderRepository } = require("./repositories/order-repository");

const logger = createLogger("orders.state-machine");

// Valid transitions: from state → allowed next states
const VALID_TRANSITIONS = {
  DRAFT:       ["SUBMITTED", "CANCELLED"],
  SUBMITTED:   ["PROCESSING", "CANCELLED"],
  PROCESSING:  ["COMPLETED", "FAILED", "CANCELLED"],
  FAILED:      ["PROCESSING", "CANCELLED"],
  // TODO: Add BULK_RETRY_REQUESTED here
  COMPLETED:   [], // terminal state
  CANCELLED:   [], // terminal state
};

const StateMachine = {
  /**
   * Transition an entire order to a new status.
   * @param {string} orderId    - Order UUID
   * @param {string} newStatus  - Target status (must be in VALID_TRANSITIONS)
   */
  async transition(orderId, newStatus) {
    const order = await OrderRepository.findById(orderId);
    if (!order) throw new Error(`Order not found: ${orderId}`);

    const allowed = VALID_TRANSITIONS[order.status] || [];
    if (!allowed.includes(newStatus)) {
      throw new Error(
        `Invalid transition: ${order.status} → ${newStatus} for order ${orderId}`
      );
    }

    await OrderRepository.updateStatus(orderId, newStatus);
    logger.info("Order status transitioned", { orderId, from: order.status, to: newStatus });
    return { orderId, from: order.status, to: newStatus };
  },

  /**
   * Transition a single line item within an order to a new status.
   * If all line items fail, the order transitions to FAILED.
   * If all line items complete, the order transitions to COMPLETED.
   *
   * @param {string} orderId    - Order UUID
   * @param {string} lineItemId - Line item UUID
   * @param {string} newStatus  - 'COMPLETED' | 'FAILED' | 'RESERVED'
   */
  async transitionLineItem(orderId, lineItemId, newStatus) {
    const order = await OrderRepository.findById(orderId);
    if (!order) throw new Error(`Order not found: ${orderId}`);

    await OrderRepository.updateLineItemStatus(orderId, lineItemId, newStatus);
    logger.info("Line item status updated", { orderId, lineItemId, newStatus });

    // Check if all line items have settled
    const updatedOrder = await OrderRepository.findById(orderId);
    const allComplete = updatedOrder.lineItems.every(li => li.status === "COMPLETED");
    const anyFailed   = updatedOrder.lineItems.some(li => li.status === "FAILED");

    if (allComplete) {
      await this.transition(orderId, "COMPLETED");
      eventBus.publish(EVENT_TYPES.ORDER_COMPLETED, {
        orderId,
        clientId: updatedOrder.clientId,
        lineItemCount: updatedOrder.lineItems.length,
        completedAt: new Date().toISOString(),
      });
    } else if (anyFailed && updatedOrder.status === "PROCESSING") {
      await this.transition(orderId, "FAILED");
      eventBus.publish(EVENT_TYPES.ORDER_LINE_ITEM_FAILED, {
        orderId,
        lineItemId,
        reason: "payment_failed",
        retryable: true,
        attemptNum: 1,
        failedAt: new Date().toISOString(),
      });
    }
  },

  // TODO (Exercise 4): Add requestBulkRetry(orderId) method here
  // This method should:
  //   1. Validate order is in FAILED state
  //   2. Transition order to BULK_RETRY_REQUESTED
  //   3. Return the list of retryable line items
};

module.exports = { StateMachine, VALID_TRANSITIONS };
