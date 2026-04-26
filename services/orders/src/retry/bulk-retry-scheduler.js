/**
 * services/orders/src/retry/bulk-retry-scheduler.js
 *
 * Bulk Order Retry Scheduler — Exercise 4: Implement this file.
 *
 * This class orchestrates the retry of failed line items within an order.
 * It uses exponential backoff (see shared/utils/retry.js for intervals).
 *
 * TODO (Exercise 4 — Constraint Prompt):
 *
 *   Using Claude Code with a constraint prompt scoped to this file only,
 *   implement the BulkRetryScheduler class with these methods:
 *
 *   schedule(orderId)
 *     - Find all FAILED, retryable line items in the order
 *     - Schedule each one for retry using getRetryDelay(attemptNum)
 *     - Publish ORDER_BULK_RETRY_REQUESTED event via eventBus
 *     - Return: { orderId, scheduledCount, firstRetryAt }
 *
 *   retry(orderId, lineItemId, attemptNum)
 *     - Attempt to re-process a single failed line item
 *     - If payment succeeds: update line item to COMPLETED
 *     - If payment fails and attemptNum < MAX_RETRIES: schedule next retry
 *     - If exhausted: mark as permanently failed, publish event, notify
 *     - Return: { success: boolean, nextAttemptAt?: string }
 *
 * Constraint: Do NOT modify state-machine.js or event-types.js directly.
 *             Use them via their exported functions only.
 */
const { createLogger } = require("../../../../shared/utils/logger");
const { getRetryDelay, isRetryable, MAX_RETRIES } = require("../../../../shared/utils/retry");
const { eventBus } = require("../../../../core/events");
const { EVENT_TYPES } = require("../../../../core/events/event-types");
const { OrderRepository } = require("../repositories/order-repository");

const logger = createLogger("orders.retry-scheduler");

class BulkRetryScheduler {
  /**
   * Schedule bulk retry for all retryable failed line items in an order.
   * @param {string} orderId
   * @returns {Promise<{ orderId: string, scheduledCount: number, firstRetryAt: string }>}
   */
  async schedule(orderId) {
    // TODO: Implement this method
    // Hint: Use OrderRepository.findById() to get the order
    //       Filter lineItems where status === 'FAILED' and isRetryable(reason, attemptNum)
    //       Schedule each using setTimeout with getRetryDelay(1) for first attempt
    //       Publish eventBus.publish(EVENT_TYPES.ORDER_BULK_RETRY_REQUESTED, { ... })
    throw new Error("BulkRetryScheduler.schedule() not yet implemented — Exercise 4");
  }

  /**
   * Retry a single failed line item.
   * @param {string} orderId
   * @param {string} lineItemId
   * @param {number} attemptNum - 1-based
   */
  async retry(orderId, lineItemId, attemptNum) {
    // TODO: Implement this method
    throw new Error("BulkRetryScheduler.retry() not yet implemented — Exercise 4");
  }
}

module.exports = { BulkRetryScheduler };
