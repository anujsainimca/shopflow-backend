/**
 * services/orders/src/repositories/order-repository.js
 *
 * Data access layer for the orders service.
 * Architecture rule: ALL database access goes through this repository.
 * Never write raw SQL in controller or business logic files.
 *
 * In this lab, storage is in-memory. Production uses PostgreSQL.
 */

// In-memory store — simulates the orders database for the lab
const orders = new Map();

// Seed with sample data so exercises have something to work with
const SAMPLE_ORDERS = [
  {
    id: "ord-001",
    clientId: "client-acme",
    status: "FAILED",
    lineItems: [
      { id: "li-001", productId: "prod-a", quantity: 10, unitPrice: 2500, status: "COMPLETED" },
      { id: "li-002", productId: "prod-b", quantity: 5,  unitPrice: 8000, status: "FAILED"    },
      { id: "li-003", productId: "prod-c", quantity: 2,  unitPrice: 15000, status: "FAILED"   },
    ],
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "ord-002",
    clientId: "client-globex",
    status: "PROCESSING",
    lineItems: [
      { id: "li-004", productId: "prod-d", quantity: 100, unitPrice: 500, status: "RESERVED" },
      { id: "li-005", productId: "prod-e", quantity: 50,  unitPrice: 1200, status: "RESERVED"},
    ],
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "ord-003",
    clientId: "client-initech",
    status: "COMPLETED",
    lineItems: [
      { id: "li-006", productId: "prod-a", quantity: 25, unitPrice: 2500, status: "COMPLETED" },
    ],
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
];
SAMPLE_ORDERS.forEach(o => orders.set(o.id, o));

const OrderRepository = {
  async findById(orderId) {
    return orders.get(orderId) || null;
  },

  async findByStatus(status) {
    return Array.from(orders.values()).filter(o => o.status === status);
  },

  async findFailedWithRetryableItems() {
    return Array.from(orders.values()).filter(o =>
      o.status === "FAILED" &&
      o.lineItems.some(li => li.status === "FAILED")
    );
  },

  async updateStatus(orderId, status) {
    const order = orders.get(orderId);
    if (!order) throw new Error(`Order not found: ${orderId}`);
    order.status = status;
    order.updatedAt = new Date().toISOString();
    orders.set(orderId, order);
    return order;
  },

  async updateLineItemStatus(orderId, lineItemId, status) {
    const order = orders.get(orderId);
    if (!order) throw new Error(`Order not found: ${orderId}`);
    const li = order.lineItems.find(l => l.id === lineItemId);
    if (!li) throw new Error(`Line item not found: ${lineItemId}`);
    li.status = status;
    order.updatedAt = new Date().toISOString();
    orders.set(orderId, order);
    return order;
  },

  async save(order) {
    orders.set(order.id, order);
    return order;
  },

  async list() {
    return Array.from(orders.values());
  },
};

module.exports = { OrderRepository };
