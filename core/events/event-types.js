/**
 * core/events/event-types.js
 *
 * Canonical list of all events in the ShopFlow system.
 * If you need a new event, add it here first, then add its schema
 * to core/events/schemas/.
 *
 * Convention: SERVICE_NAME.PAST_TENSE_VERB
 */
const EVENT_TYPES = {
  // ── Order events ───────────────────────────────────────────────────────
  ORDER_CREATED:              "order.created",
  ORDER_LINE_ITEM_FAILED:     "order.line_item_failed",
  ORDER_COMPLETED:            "order.completed",
  ORDER_CANCELLED:            "order.cancelled",

  // ── Bulk retry events ──────────────────────────────────────────────────
  // TODO (Exercise 4): Add bulk retry event types here
  // ORDER_BULK_RETRY_REQUESTED: "order.bulk_retry_requested",
  // ORDER_BULK_RETRY_COMPLETED: "order.bulk_retry_completed",

  // ── Payment events ─────────────────────────────────────────────────────
  PAYMENT_AUTHORISED:         "payment.authorised",
  PAYMENT_FAILED:             "payment.failed",
  PAYMENT_REFUNDED:           "payment.refunded",

  // ── Inventory events ───────────────────────────────────────────────────
  INVENTORY_RESERVED:         "inventory.reserved",
  INVENTORY_RELEASED:         "inventory.released",
  INVENTORY_INSUFFICIENT:     "inventory.insufficient",

  // ── Notification events ────────────────────────────────────────────────
  NOTIFICATION_SENT:          "notification.sent",
  NOTIFICATION_FAILED:        "notification.failed",
};

module.exports = { EVENT_TYPES };
