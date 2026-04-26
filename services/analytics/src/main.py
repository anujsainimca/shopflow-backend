"""
services/analytics/src/main.py

Analytics Service — BI pipeline, report generation, dashboard data.

Language: Python 3.11 / FastAPI
Port: 4003

OUT OF SCOPE for Bulk Retry (Exercise 4 and 5):
  This service is read-only from the perspective of the retry feature.
  It consumes ORDER_COMPLETED and ORDER_CANCELLED events to build reports.
  Do not modify this service during the lab exercises.
"""
from fastapi import FastAPI

app = FastAPI(title="ShopFlow Analytics Service")

@app.get("/api/analytics/bulk-orders/summary")
async def bulk_order_summary():
    """
    Returns a summary of bulk order performance.
    Used by the enterprise client dashboard.
    """
    return {
        "period": "last_30_days",
        "total_bulk_orders": 1842,
        "orders_with_failures": 423,
        "failure_rate_pct": 22.9,
        "retry_success_rate_pct": 78.4,
        "avg_line_items_per_order": 312,
    }

@app.get("/health")
def health():
    return {"status": "ok", "service": "analytics"}
