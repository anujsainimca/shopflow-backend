/**
 * core/models/client.js
 *
 * Enterprise client model — shared across orders, admin, and analytics services.
 */

/**
 * @typedef {Object} Client
 * @property {string} id             - UUID
 * @property {string} name           - Company name
 * @property {string} tier           - 'starter' | 'growth' | 'enterprise'
 * @property {string} contactEmail   - Primary billing contact
 * @property {boolean} bulkOrdersEnabled - Has feature flag for bulk orders
 */

const CLIENT_TIERS = {
  STARTER:    "starter",
  GROWTH:     "growth",
  ENTERPRISE: "enterprise",
};

module.exports = { CLIENT_TIERS };
