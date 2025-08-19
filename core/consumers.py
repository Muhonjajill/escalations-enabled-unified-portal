# core/consumers.py
"""import json
from channels.generic.websocket import AsyncWebsocketConsumer

class EscalationConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.channel_layer.group_add("escalations", self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard("escalations", self.channel_name)

    async def escalation_message(self, event):
        await self.send(text_data=json.dumps(event["message"]))"""



import json
from channels.generic.websocket import AsyncWebsocketConsumer
from django.utils.timezone import localtime
from .models import Ticket

class EscalationConsumer(AsyncWebsocketConsumer):
    group_name = "escalations"

    async def connect(self):
        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()

        # Optional: send current list on connect
        await self._send_latest()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(self.group_name, self.channel_name)

    async def escalation_update(self, event):
        # Called when server broadcasts {"type": "escalation.update"}
        await self._send_latest()

    async def _send_latest(self):
        qs = Ticket.objects.filter(is_escalated=True).order_by("-escalated_at")[:10]
        payload = [{
            "id": t.id,
            "title": t.title,
            "priority": (t.priority or "").title(),
            "escalated_at": localtime(t.escalated_at).strftime("%Y-%m-%d %H:%M"),
        } for t in qs]
        await self.send(text_data=json.dumps({"tickets": payload}))

