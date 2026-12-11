from pathlib import Path

from django.db import connection
from rest_framework.test import APITestCase


class TransferApiTests(APITestCase):

    def setUp(self):
        schema_file = Path(__file__).resolve().parent.parent / "schema.sql"
        with connection.cursor() as cursor:
            cursor.execute(schema_file.read_text(encoding="utf-8"))

    def test_create_transfer_amount_too_small(self):
        body = {"customerId": 1, "recipientId": 1, "amount": 5}
        response = self.client.post("/transfers", body, format="json")
        self.assertEqual(response.status_code, 400)

    def test_cancel_pending_transfer(self):
        response = self.client.patch("/transfers/2/cancel", {}, format="json")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["status"], "CANCELLED")