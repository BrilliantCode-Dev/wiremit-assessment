from django.db import connection
from django.db.utils import OperationalError
from rest_framework.decorators import api_view
from rest_framework.response import Response
from decimal import Decimal, InvalidOperation
from fees import calculate_fee

COLUMNS = "id, customer_id, recipient_id, amount, fee, total, status, created_at"


def row_to_transfer(row):
    return {
        "id": row[0],
        "customerId": row[1],
        "recipientId": row[2],
        "amount": row[3],
        "fee": row[4],
        "total": row[5],
        "status": row[6],
        "createdAt": row[7],
    }

@api_view(["GET"])
def health(request):
    try:
        connection.ensure_connection()
    except OperationalError:
        return Response({"error": "Database cannot be reached"}, status=503)
    return Response({"status": "ok"})


@api_view(["POST"])
def create_transfer(request):
    customer_id = request.data.get("customerId")
    recipient_id = request.data.get("recipientId")

    if not isinstance(customer_id, int) or not isinstance(recipient_id, int):
        return Response({"error": "customerId and recipientId must be whole numbers"}, status=400)

    try:
        amount = Decimal(str(request.data.get("amount")))
    except InvalidOperation:
        return Response({"error": "amount must be a number"}, status=400)

    if not amount.is_finite():
        return Response({"error": "amount must be a number"}, status=400)
    if amount < 10 or amount > 1000:
        return Response({"error": "amount must be between 10 and 1000"}, status=400)

    amount = amount.quantize(Decimal("0.01"))

    with connection.cursor() as cursor:
        cursor.execute("SELECT id FROM customers WHERE id = %s", [customer_id])
        if cursor.fetchone() is None:
            return Response({"error": "Customer does not exist"}, status=400)

        cursor.execute(
            "SELECT id FROM recipients WHERE id = %s AND customer_id = %s",
            [recipient_id, customer_id],
        )
        if cursor.fetchone() is None:
            return Response({"error": "Recipient does not belong to this customer"}, status=400)
        
        fee = calculate_fee(amount)
        total = amount + fee

        cursor.execute(
            "INSERT INTO transfers (customer_id, recipient_id, amount, fee, total, status) "
            "VALUES (%s, %s, %s, %s, %s, 'PENDING') RETURNING " + COLUMNS,
            [customer_id, recipient_id, amount, fee, total],
        )
        row = cursor.fetchone()

    return Response(row_to_transfer(row), status=201)

@api_view(["GET"])
def get_transfer(request, transfer_id):
    with connection.cursor() as cursor:
        cursor.execute("SELECT " + COLUMNS + " FROM transfers WHERE id = %s", [transfer_id])
        row = cursor.fetchone()

    if row is None:
        return Response({"error": "Transfer not found"}, status=404)

    return Response(row_to_transfer(row))

@api_view(["PATCH"])
def cancel_transfer(request, transfer_id):
    with connection.cursor() as cursor:
        cursor.execute(
            "UPDATE transfers SET status = 'CANCELLED' "
            "WHERE id = %s AND status = 'PENDING' RETURNING " + COLUMNS,
            [transfer_id],
        )
        row = cursor.fetchone()

        if row is None:
            cursor.execute("SELECT id FROM transfers WHERE id = %s", [transfer_id])
            if cursor.fetchone() is None:
                return Response({"error": "Transfer not found"}, status=404)
            return Response({"error": "Only PENDING transfers can be cancelled"}, status=409)

    return Response(row_to_transfer(row))

@api_view(["GET"])
def customer_transfers(request, customer_id):
    status = request.query_params.get("status")

    if status is not None:
        status = status.upper()
        if status not in ["PENDING", "PAID", "FAILED", "CANCELLED"]:
            return Response({"error": "status must be PENDING, PAID, FAILED or CANCELLED"}, status=400)

    with connection.cursor() as cursor:
        cursor.execute("SELECT id FROM customers WHERE id = %s", [customer_id])
        if cursor.fetchone() is None:
            return Response({"error": "Customer not found"}, status=404)

        sql = "SELECT " + COLUMNS + " FROM transfers WHERE customer_id = %s"
        params = [customer_id]

        if status:
            sql += " AND status = %s"
            params.append(status)

        sql += " ORDER BY created_at DESC"
        cursor.execute(sql, params)
        rows = cursor.fetchall()

    return Response([row_to_transfer(row) for row in rows])