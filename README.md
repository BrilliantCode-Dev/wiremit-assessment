# Wiremit Transfers Service

## Task 1: Database
- `schema.sql` creates the tables (customers, recipients, transfers) and adds sample data.
- `queries.sql` has the three queries (a), (b) and (c).
- Run both files on a PostgreSQL database.

Assumption: query (b) counts only PENDING and PAID transfers. The sample data uses dates relative to today, so (b) depends on the day it is run.


## Task 2: Fee calculation
Fixed the function in `fees.py`:
- 0.3 changed to 0.03 (3%, not 30%)
- `fee == 2` changed to `fee = 2` (assignment, not comparison)
- `round(fee)` changed to rounding to 2 decimal places
- Used Decimal instead of float for exact money values
- Added a check that the amount is between 10 and 1,000

Run the tests: `python -m unittest test_fees.py -v`