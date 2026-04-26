/**
 * shared/utils/logger.js
 *
 * Structured logger for all ShopFlow services.
 * Always use this instead of console.log in service code.
 */

function log(level, service, message, context = {}) {
  const entry = {
    ts: new Date().toISOString(),
    level,
    service,
    message,
    ...context,
  };
  if (level === "error") {
    console.error(JSON.stringify(entry));
  } else {
    console.log(JSON.stringify(entry));
  }
}

const createLogger = (service) => ({
  info:  (msg, ctx) => log("info",  service, msg, ctx),
  warn:  (msg, ctx) => log("warn",  service, msg, ctx),
  error: (msg, ctx) => log("error", service, msg, ctx),
  debug: (msg, ctx) => log("debug", service, msg, ctx),
});

module.exports = { createLogger };
