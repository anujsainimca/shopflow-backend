"""
services/notifications/src/handlers/order_handler.py

Handles order-related events and triggers appropriate notifications.
DO NOT MODIFY during the lab — this is the reference implementation.
"""
from src.services.email_service import EmailService

email_service = EmailService()


def register_subscriptions():
    """Register all event subscriptions for this handler."""
    # In a real system, this would subscribe to the event bus
    # For the lab, we expose the handlers directly for testing
    print("[notifications] Order event subscriptions registered")


async def handle_order_completed(event: dict):
    """
    Triggered by: ORDER_COMPLETED event
    Sends: order confirmation email to enterprise client
    """
    order_id = event["payload"]["orderId"]
    client_id = event["payload"]["clientId"]
    await email_service.send(
        template="order-completed",
        recipient_id=client_id,
        context={"order_id": order_id, "line_item_count": event["payload"]["lineItemCount"]},
    )


async def handle_order_line_item_failed(event: dict):
    """
    Triggered by: ORDER_LINE_ITEM_FAILED event
    Sends: failure alert email to enterprise client
    """
    order_id = event["payload"]["orderId"]
    line_item_id = event["payload"]["lineItemId"]
    await email_service.send(
        template="line-item-failed",
        recipient_id=event["payload"].get("clientId"),
        context={"order_id": order_id, "line_item_id": line_item_id},
    )
