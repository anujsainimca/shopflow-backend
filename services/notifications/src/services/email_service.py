"""
services/notifications/src/services/email_service.py

Email delivery service — DO NOT MODIFY.
Use this class as-is in your retry_handler.py implementation.
"""
import asyncio
from datetime import datetime


class EmailService:
    """Sends transactional emails using ShopFlow's email infrastructure."""

    async def send(self, template: str, recipient_id: str, context: dict) -> dict:
        """
        Send an email using a named template.

        Args:
            template:     Template name (e.g. 'bulk-retry-status')
            recipient_id: Enterprise client UUID — email looked up from client record
            context:      Template variables as a dict

        Returns:
            { message_id: str, status: 'sent' | 'queued' | 'failed' }
        """
        # Simulated send — in production this calls an email API
        await asyncio.sleep(0.05)  # simulate network latency
        print(f"[EmailService] Sending '{template}' to client {recipient_id}")
        print(f"[EmailService] Context: {context}")
        return {
            "message_id": f"msg_{datetime.utcnow().timestamp():.0f}",
            "status": "sent",
            "template": template,
            "recipient_id": recipient_id,
        }

    async def send_bulk(self, template: str, recipient_ids: list, context: dict) -> list:
        """Send the same template to multiple recipients."""
        results = []
        for recipient_id in recipient_ids:
            result = await self.send(template, recipient_id, context)
            results.append(result)
        return results
