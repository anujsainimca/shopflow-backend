/**
 * shared/utils/retry.js
 *
 * Generic exponential backoff retry utility.
 * Used by the bulk retry scheduler (Exercise 4 — yours to implement).
 *
 * The retry intervals for ShopFlow bulk orders are:
 *   Attempt 1: wait 5 minutes
 *   Attempt 2: wait 15 minutes
 *   Attempt 3: wait 60 minutes
 *   After 3 failures: mark as permanently failed, notify client
 */

const RETRY_INTERVALS_MS = [
  5  * 60 * 1000,  //  5 minutes
  15 * 60 * 1000,  // 15 minutes
  60 * 60 * 1000,  // 60 minutes
];
const MAX_RETRIES = 3;

/**
 * Calculate the delay in ms for a given attempt number.
 * @param {number} attemptNum - 1-based attempt number
 * @returns {number} Delay in milliseconds
 */
function getRetryDelay(attemptNum) {
  if (attemptNum < 1 || attemptNum > MAX_RETRIES) {
    throw new Error(`Invalid attempt number: ${attemptNum}. Max retries: ${MAX_RETRIES}`);
  }
  return RETRY_INTERVALS_MS[attemptNum - 1];
}

/**
 * Returns true if a line item failure is eligible for retry.
 * @param {string} failureReason - From ORDER_LINE_ITEM_FAILED event
 * @param {number} attemptNum    - How many times it's been tried
 */
function isRetryable(failureReason, attemptNum) {
  if (attemptNum >= MAX_RETRIES) return false;
  // Only payment failures are retryable — inventory and validation are not
  return failureReason === "payment_failed";
}

module.exports = { getRetryDelay, isRetryable, MAX_RETRIES, RETRY_INTERVALS_MS };
