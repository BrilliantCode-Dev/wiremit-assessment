# Wiremit Transfers Service

A small transfers service built with Django REST Framework and PostgreSQL. Customers send USD to saved recipients. The fee is 3% of the amount, with a minimum of USD 2.00, and the customer pays amount + fee. Amounts must be between USD 10 and USD 1,000.

## Files
| File | What it is |
|---|---|
| `schema.sql` | Creates the tables (customers, recipients, transfers) and loads sample data |
| `queries.sql` | The three queries (a), (b) and (c) |
| `fees.py` | Fee calculation (fixed version of the colleague's function) |
| `test_fees.py` | Unit tests for the fee calculation |
| `api/` | The endpoints (`views.py`, `urls.py`) and the API tests |
| `Dockerfile`, `docker-compose.yml`, `.env.example` | Run everything with Docker |
| `.github/workflows/tests.yml` | CI: runs the tests and checks the Docker setup on every push |

## 1. Start the service

### Option A: Docker (one command)
1. Copy the example settings: `copy .env.example .env` (Mac/Linux: `cp .env.example .env`)
2. Open `.env` and set a database password. Never commit this file.
3. Run: `docker compose up --build`
4. The tables and sample data load automatically. Open http://127.0.0.1:8000/health

### Option B: Without Docker (needs Python 3.13 and PostgreSQL)
1. Get the code and open a terminal in the project folder:
   `git clone <repo-url>` then `cd wiremit-assessment`
2. Create a virtual environment and install the packages:
   ```
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Load the tables and sample data into the `postgres` database. Either run
   `psql -U postgres -d postgres -f schema.sql`
   or open `schema.sql` in VS Code (SQLTools), select everything and run it.
4. Set the database password (it is not stored in the code) and start the server:
   ```
   $env:DB_PASSWORD='your-postgres-password'
   python manage.py runserver
   ```
5. Open http://127.0.0.1:8000/health. You should see `{"status": "ok"}`.

## 2. Try the endpoints
Open each address in a browser. For POST and PATCH, the page says "Method Not Allowed" at first: scroll to the bottom, choose `application/json`, paste the body and click the **POST** or **PATCH** button.

| Endpoint | Address | Body | Expected result |
|---|---|---|---|
| `GET /health` | `/health` | none | `{"status": "ok"}` |
| `POST /transfers` (valid) | `/transfers` | `{"customerId": 1, "recipientId": 1, "amount": 100}` | **201**, fee 3.0, total 103.0, status PENDING |
| `POST /transfers` (invalid amount) | `/transfers` | `{"customerId": 1, "recipientId": 1, "amount": 5}` | **400**, "amount must be between 10 and 1000" |
| `POST /transfers` (wrong recipient) | `/transfers` | `{"customerId": 1, "recipientId": 3, "amount": 100}` | **400**, "Recipient does not belong to this customer" |
| `POST /transfers` (no such customer) | `/transfers` | `{"customerId": 99, "recipientId": 1, "amount": 100}` | **400**, "Customer does not exist" |
| `GET /transfers/{id}` | `/transfers/1` | none | **200**, the transfer |
| `GET /transfers/{id}` (missing) | `/transfers/999` | none | **404** |
| `PATCH /transfers/{id}/cancel` | `/transfers/11/cancel` (use the id of the transfer you just created) | `{}` | **200**, status CANCELLED |
| Cancel the same one again | `/transfers/11/cancel` | `{}` | **409**, only PENDING transfers can be cancelled |
| Cancel a PAID transfer | `/transfers/1/cancel` | `{}` | **409** |
| `GET /customers/{id}/transfers` | `/customers/1/transfers` | none | **200**, newest first |
| Same, with a filter | `/customers/1/transfers?status=PAID` | none | only PAID transfers |
| Invalid filter | `/customers/1/transfers?status=abc` | none | **400** |

## 3. Run the three queries
`queries.sql` has queries (a), (b) and (c). Open it in VS Code (SQLTools), highlight one query at a time and run it, or run `psql -U postgres -d postgres -f queries.sql`.

- (a) PENDING transfers older than 1 hour, with customer and recipient names
- (b) Total amount and total fees per customer this month, highest first
- (c) Customers who have never sent a transfer

On a fresh load of `schema.sql`: (a) returns 2 rows (Tariro to Peter, Farai to Grace), (b) shows Farai first and then Tariro, and (c) returns Rudo Chikwanha.

To reset the sample data at any time, run `schema.sql` again. Its dates are relative to the moment it runs.

## 4. Run the tests
- Without Docker: `python manage.py test` (set `DB_PASSWORD` first)
- With Docker: `docker compose exec api python manage.py test`
- There are 7 unit tests for the fee calculation and 2 API tests. The API tests load `schema.sql` into a temporary test database.
- GitHub Actions runs the tests on every push, and a second job builds the Docker setup and checks `/health`.

## Design notes
- **Fee fix (Task 2):** the original used 0.3 instead of 0.03, `==` instead of `=`, and `round()` to a whole number. The fixed version in `fees.py` uses `Decimal` for exact money and rounds to 2 decimals.
- **Money:** stored as `NUMERIC(10,2)` and handled as `Decimal`, never as float.
- **Rules in two places:** the API validates input and returns clear 400 errors. The database also enforces them (`CHECK` constraints on amount, status and total).
- **Cancel:** one `UPDATE ... WHERE status = 'PENDING'` statement, so a transfer cannot be cancelled twice.
- **Secrets:** all database settings come from environment variables. `.env` is not committed, only `.env.example`.
- The tables come from `schema.sql`, so Django migrations are not used.
- Query (b) counts only PENDING and PAID transfers, because FAILED and CANCELLED sent no money.

## What I would do next
- Add an idempotency key to `POST /transfers`, so a retried request cannot create a duplicate transfer
- Make the database enforce that a recipient belongs to the sender (composite foreign key)
- Add tests for every endpoint
- Use gunicorn instead of the Django development server
- Add authentication and pagination

## Not finished
- Only two API tests were written (invalid amount on POST, cancel a pending transfer).