/**
 * core/events/index.js
 *
 * Central event bus for ShopFlow.
 * ALL inter-service communication goes through this module.
 * Services publish events here; other services consume them.
 *
 * Architecture rule: Services NEVER call each other directly.
 * If service A needs something from service B, A publishes an event
 * and B listens for it.
 */
const EventEmitter = require("events");

class ShopFlowEventBus extends EventEmitter {
  constructor() {
    super();
    this.setMaxListeners(50); // many services subscribe
  }

  /**
   * Publish an event to all subscribers.
   * @param {string} eventName - Must match a constant from EVENT_TYPES
   * @param {object} payload   - Event payload (must match schema in schemas/)
   */
  publish(eventName, payload) {
    console.log(`[EventBus] Publishing: ${eventName}`, { payload });
    this.emit(eventName, { eventName, payload, timestamp: new Date().toISOString() });
  }

  /**
   * Subscribe to an event.
   * @param {string}   eventName - Event to listen for
   * @param {Function} handler   - Called with { eventName, payload, timestamp }
   */
  subscribe(eventName, handler) {
    this.on(eventName, handler);
  }
}

// Singleton event bus — shared across all services in the same process
const eventBus = new ShopFlowEventBus();

module.exports = { eventBus };
