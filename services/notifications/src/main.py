"""
services/notifications/src/main.py

Notifications Service — Email, SMS, and webhook delivery for ShopFlow.

Port: 4001
Language: Python 3.11 / FastAPI

This service:
  - Listens for events from the event bus
  - Sends emails via EmailService
  - Sends SMS via SMSService
  - Delivers webhooks to enterprise client endpoints

Architecture:
  - Consumes events: ORDER_COMPLETED, ORDER_LINE_ITEM_FAILED, PAYMENT_FAILED
  - Never calls other services directly
  - Publishes: NOTIFICATION_SENT, NOTIFICATION_FAILED

IN SCOPE for Exercise 5:
  handlers/retry_handler.py — add handler for OrderBulkRetryCompleted event
  templates/bulk-retry-status — email template (to be created)

OUT OF SCOPE:
  handlers/order_handler.py — do not modify
  services/email_service.py — do not modify
"""
from fastapi import FastAPI
from contextlib import asynccontextmanager
from src.handlers import order_handler

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Subscribe to events on startup
    order_handler.register_subscriptions()
    yield

app = FastAPI(title="ShopFlow Notifications Service", lifespan=lifespan)

@app.get("/health")
def health():
    return {"status": "ok", "service": "notifications"}
