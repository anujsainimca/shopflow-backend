/**
 * core/errors/index.js
 *
 * Typed error classes used across all ShopFlow services.
 * Always throw these instead of plain Error objects — they carry
 * structured context that helps with debugging and event payloads.
 */

class ShopFlowError extends Error {
  constructor(message, code, context = {}) {
    super(message);
    this.name = "ShopFlowError";
    this.code = code;
    this.context = context;
  }
}

class PaymentFailedError extends ShopFlowError {
  constructor(orderId, lineItemId, stripeError) {
    super(`Payment failed for line item ${lineItemId}`, "PAYMENT_FAILED", {
      orderId, lineItemId, stripeError,
    });
    this.name = "PaymentFailedError";
    this.retryable = true;
  }
}

class InventoryInsufficientError extends ShopFlowError {
  constructor(productId, requested, available) {
    super(`Insufficient inventory for product ${productId}`, "INVENTORY_INSUFFICIENT", {
      productId, requested, available,
    });
    this.name = "InventoryInsufficientError";
    this.retryable = false; // Don't retry inventory failures automatically
  }
}

class ValidationError extends ShopFlowError {
  constructor(field, message) {
    super(`Validation failed: ${field} — ${message}`, "VALIDATION_ERROR", { field });
    this.name = "ValidationError";
    this.retryable = false;
  }
}

module.exports = {
  ShopFlowError,
  PaymentFailedError,
  InventoryInsufficientError,
  ValidationError,
};
