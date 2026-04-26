"""
services/notifications/src/handlers/retry_handler.py

Handles bulk retry events and sends retry status notifications.

TODO (Exercise 5 — Python Constraint Prompt):

Using Claude Code with a constraint prompt scoped to this file only:

  Implement handle_bulk_retry_completed(event: dict)

  This handler is called when ORDER_BULK_RETRY_COMPLETED is published.
  It must:
    1. Extract order_id and retry_results from event['payload']
    2. Use EmailService to send the 'bulk-retry-status' template
    3. The template context must include:
         order_id       (str)
         retry_results  (list of dicts: { line_item_id, success, attempt_num })
         success_count  (int)
         failed_count   (int)

  CONSTRAINT:
    - Use ONLY: async def, Pydantic models, EmailService class
    - Do NOT import from services/orders/ or any Node.js files
    - Do NOT modify email_service.py
    - Output: this file only — git diff format

  Language: Python 3.11, async def, Pydantic v2 models
"""
from pydantic import BaseModel
from typing import List
from src.services.email_service import EmailService

email_service = EmailService()


class RetryResult(BaseModel):
    line_item_id: str
    success: bool
    attempt_num: int


class BulkRetryCompletedPayload(BaseModel):
    order_id: str
    retry_results: List[RetryResult]


async def handle_bulk_retry_completed(event: dict):
    """
    TODO: Implement this handler.
    See module docstring for full specification.
    """
    raise NotImplementedError(
        "Exercise 5: implement handle_bulk_retry_completed() "
        "using a constraint prompt scoped to this file only."
    )
