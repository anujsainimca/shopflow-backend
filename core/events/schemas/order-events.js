/**
 * core/events/schemas/order-events.js
 *
 * JSON schemas for all order-related events.
 * Validate payloads against these before publishing.
 *
 * READ-ONLY in the Bulk Retry lab exercises — do not modify existing schemas.
 * Add new schemas for new event types at the bottom.
 */

const ORDER_LINE_ITEM_FAILED_SCHEMA = {
  orderId:    "string (UUID)",
  lineItemId: "string (UUID)",
  reason:     "enum: payment_failed | inventory_insufficient | validation_error",
  retryable:  "boolean",
  attemptNum: "integer (1-based)",
  failedAt:   "ISO 8601 timestamp",
};

const ORDER_COMPLETED_SCHEMA = {
  orderId:      "string (UUID)",
  clientId:     "string (UUID)",
  lineItemCount:"integer",
  totalAmount:  "number (GBP pence)",
  completedAt:  "ISO 8601 timestamp",
};

// TODO (Exercise 4): Add OrderBulkRetryCompleted schema here
// const ORDER_BULK_RETRY_COMPLETED_SCHEMA = { ... }

module.exports = {
  ORDER_LINE_ITEM_FAILED_SCHEMA,
  ORDER_COMPLETED_SCHEMA,
};
