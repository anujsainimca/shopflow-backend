/**
 * shared/auth/jwt.js
 *
 * JWT validation middleware for all ShopFlow services.
 * Architecture rule: Every service uses this — never implement
 * your own auth logic in service code.
 */
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "shopflow-dev-secret-change-in-prod";

/**
 * Express middleware — validates Bearer token, attaches decoded payload to req.user
 */
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing or invalid Authorization header" });
  }
  const token = authHeader.slice(7);
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

/**
 * Check if the authenticated user has a specific permission.
 * @param {string} permission - e.g. 'orders:write', 'bulk_retry:trigger'
 */
function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.user?.permissions?.includes(permission)) {
      return res.status(403).json({ error: `Permission required: ${permission}` });
    }
    next();
  };
}

module.exports = { requireAuth, requirePermission };
