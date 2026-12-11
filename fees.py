from decimal import Decimal, ROUND_HALF_UP


def calculate_fee(amount):
    amount = Decimal(str(amount))

    if amount < 10 or amount > 1000:
        raise ValueError("Amount must be between 10 and 1000")

    fee = amount * Decimal("0.03")

    if fee < 2:
        fee = Decimal("2.00")

    return fee.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)