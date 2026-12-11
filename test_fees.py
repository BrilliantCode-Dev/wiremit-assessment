import unittest
from decimal import Decimal
from fees import calculate_fee


class TestCalculateFee(unittest.TestCase):

    def test_10_gives_minimum_fee(self):
        self.assertEqual(calculate_fee(10.00), Decimal("2.00"))

    def test_50_gives_minimum_fee(self):
        self.assertEqual(calculate_fee(50.00), Decimal("2.00"))

    def test_66_67_gives_minimum_fee(self):
        self.assertEqual(calculate_fee(66.67), Decimal("2.00"))

    def test_100_gives_3_percent(self):
        self.assertEqual(calculate_fee(100.00), Decimal("3.00"))

    def test_1000_gives_30(self):
        self.assertEqual(calculate_fee(1000.00), Decimal("30.00"))

    def test_below_minimum_amount_rejected(self):
        with self.assertRaises(ValueError):
            calculate_fee(5)

    def test_above_maximum_amount_rejected(self):
        with self.assertRaises(ValueError):
            calculate_fee(1001)


if __name__ == "__main__":
    unittest.main()