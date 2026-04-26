/**
 * core/models/order.js
 *
 * Shared Order domain model — used by orders, payments, and analytics services.
 * This is the source of truth for what an Order looks like in ShopFlow.
 */

/**
 * @typedef {Object} LineItem
 * @property {string} id          - UUID
 * @property {string} productId   - UUID, references catalog service
 * @property {number} quantity    - Positive integer
 * @property {number} unitPrice   - GBP pence
 * @property {LineItemStatus} status
 */

/**
 * @typedef {'PENDING'|'RESERVED'|'FAILED'|'COMPLETED'} LineItemStatus
 */

/**
 * @typedef {Object} Order
 * @property {string}     id         - UUID
 * @property {string}     clientId   - Enterprise client UUID
 * @property {LineItem[]} lineItems  - 1 to 5000 items
 * @property {OrderStatus} status
 * @property {string}     createdAt  - ISO 8601
 * @property {string}     updatedAt  - ISO 8601
 */

/**
 * @typedef {'DRAFT'|'SUBMITTED'|'PROCESSING'|'FAILED'|'COMPLETED'|'CANCELLED'} OrderStatus
 *
 * State machine transitions:
 *   DRAFT       → SUBMITTED   (client submits)
 *   SUBMITTED   → PROCESSING  (payment authorised)
 *   PROCESSING  → COMPLETED   (all line items fulfilled)
 *   PROCESSING  → FAILED      (one or more line items fail)
 *   FAILED      → PROCESSING  (manual or automatic retry)
 *   Any state   → CANCELLED   (client or admin cancels)
 *
 * TODO (Exercise 4): Add BULK_RETRY_REQUESTED state
 *   FAILED → BULK_RETRY_REQUESTED → PROCESSING
 */

const ORDER_STATUSES = {
  DRAFT:       "DRAFT",
  SUBMITTED:   "SUBMITTED",
  PROCESSING:  "PROCESSING",
  FAILED:      "FAILED",
  COMPLETED:   "COMPLETED",
  CANCELLED:   "CANCELLED",
  // TODO: BULK_RETRY_REQUESTED: "BULK_RETRY_REQUESTED",
};

module.exports = { ORDER_STATUSES };
