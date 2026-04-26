/**
 * services/gateway/src/index.js
 *
 * API Gateway — the single entry point for all external ShopFlow requests.
 * Handles: authentication, rate limiting, request routing to downstream services.
 *
 * Port: 3000 (public-facing)
 * Architecture: This service contains NO business logic.
 *               It routes, rate-limits, and authenticates — that is all.
 *
 * IN SCOPE for Session 7 lab: Read-only — understanding routing structure
 * OUT OF SCOPE for Bulk Retry feature: Do not modify for Exercise 4
 */
const express = require("express");
const rateLimit = require("express-rate-limit");
const { createProxyMiddleware } = require("http-proxy-middleware");
const { requireAuth } = require("../../../shared/auth/jwt");
const { createLogger } = require("../../../shared/utils/logger");

const app = express();
const logger = createLogger("gateway");
app.use(express.json());

// Rate limiting — enterprise tier gets higher limits
const standardLimiter = rateLimit({ windowMs: 60000, max: 100 });
const bulkLimiter     = rateLimit({ windowMs: 60000, max: 10 });

// Route: Orders service
app.use("/api/orders", requireAuth, standardLimiter,
  createProxyMiddleware({ target: `http://localhost:${process.env.ORDERS_PORT || 3001}`, changeOrigin: true })
);

// Route: Payments (internal only — gateway blocks direct external access)
// app.use("/api/payments", ...) — payments is NOT exposed externally

// Health check
app.get("/health", (req, res) => res.json({ status: "ok", service: "gateway" }));

const PORT = process.env.GATEWAY_PORT || 3000;
app.listen(PORT, () => logger.info(`Gateway running on port ${PORT}`));

module.exports = app;
