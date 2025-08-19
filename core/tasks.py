# core/tasks.py
from celery import shared_task
from django.utils import timezone
from django.db import transaction
from datetime import timedelta
from core.utilss.escalation_constants import ESCALATION_TIME_LIMITS
from core.utilss.escalation_rules import escalate_ticket

@shared_task(bind=True, max_retries=3, default_retry_delay=60)
def run_auto_escalation(self):
    """
    Periodic task that escalates tickets automatically based on
    priority and creation time thresholds.
    """
    from core.models import Ticket  # adjust to your real app path

    now = timezone.now()
    tickets = Ticket.objects.filter(status__in=['open', 'in_progress'])

    for t in tickets:
        if not t.priority or not t.created_at:
            continue

        if t.priority.lower() == 'critical':
            with transaction.atomic():
                t.refresh_from_db()
                escalate_ticket(t)
            continue

        threshold_hours = ESCALATION_TIME_LIMITS.get(t.priority.lower())
        if not threshold_hours:
            continue

        if now - t.created_at > timedelta(hours=threshold_hours):
            with transaction.atomic():
                t.refresh_from_db()
                if t.escalated_at:
                    continue
                escalate_ticket(t)
