"""
services/inventory/src/main.py

Inventory Service — stock management, warehouse sync, reorder triggers.

Port: 4002
Language: Python 3.11 / FastAPI

OUT OF SCOPE for the Bulk Order Retry feature:
  Stock is NOT re-checked on retry — business decision.
  If a line item fails due to payment, we already know stock is available.
  Only payment failures are retryable.

This file is here for you to READ and understand the service boundary.
Do not modify it during Exercise 4 or Exercise 5.
"""
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="ShopFlow Inventory Service")


class StockReservation(BaseModel):
    product_id: str
    quantity: int
    order_id: str
    line_item_id: str


@app.post("/api/inventory/reserve")
async def reserve_stock(reservation: StockReservation):
    """
    Reserve stock for an order line item.
    Called BEFORE payment authorisation.
    Returns: { reserved: bool, available_qty: int }
    """
    # Simulated stock check
    import random
    available = random.randint(0, 200)
    reserved = available >= reservation.quantity
    return {
        "reserved": reserved,
        "available_qty": available,
        "product_id": reservation.product_id,
    }


@app.get("/health")
def health():
    return {"status": "ok", "service": "inventory"}
