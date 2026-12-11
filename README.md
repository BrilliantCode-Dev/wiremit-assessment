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


## Task 3: API (Django)
Endpoints:
- `GET /health`
- `POST /transfers`
- `GET /transfers/{id}`
- `PATCH /transfers/{id}/cancel`
- `GET /customers/{id}/transfers` (optional `?status=`)

Fee rule: 3% of the amount, minimum USD 2.00. Amount must be between USD 10 and 1,000.

Tables come from `schema.sql`, so Django migrations are not used.

Tests: `python manage.py test` (the API tests load `schema.sql` into a temporary test database).


## Task 4: Run it anywhere

### Start the service
1. Copy the example settings: `cp .env.example .env` (Windows: `copy .env.example .env`)
2. Open `.env` and set a database password. Never commit this file.
3. Start the API and the database with one command: `docker compose up --build`
4. Open http://localhost:8000/health. It returns `{"status": "ok"}`.

`schema.sql` loads automatically the first time the database starts, so the tables and sample data are ready. To reload from scratch: `docker compose down -v`, then start again.

### Run the tests
- With Docker: `docker compose exec api python manage.py test`
- Without Docker: set the `DB_*` variables from `.env.example`, then `python manage.py test`
- Tests also run on every push with GitHub Actions (`.github/workflows/tests.yml`), which also builds the Docker setup and checks `/health`.

### What I would do next
- Add tests for the remaining endpoints
- Use gunicorn instead of the Django development server
- Add authentication and pagination
- Pin package versions in `requirements.txt`

### Not finished
- Only two API tests were written (invalid amount on POST, cancel a pending transfer).