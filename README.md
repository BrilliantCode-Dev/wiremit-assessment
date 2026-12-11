# Wiremit Transfers Service

## Task 1: Database
`schema.sql` creates the tables (customers, recipients, transfers) and adds sample data.
`queries.sql` has the three queries (a), (b) and (c).
Run both files on a PostgreSQL database.

Assumption: query (b) counts only PENDING and PAID transfers. The sample data uses dates relative to today, so (b) depends on the day it is run.

## Task 2: Fee calculation
Fixed the function in `fees.py`:
- 0.3 changed to 0.03 (3%, not 30%)
- `fee == 2` changed to `fee = 2` (assignment, not comparison)
- `round(fee)` changed to rounding to 2 decimal places
- Used Decimal instead of float for exact money values
- Added a check that the amount is between 10 and 1,000

### Run the fee function and its tests
Show the fee for the five task amounts:
```
python fees.py
```
Run the unit tests:
```
python -m unittest test_fees.py -v
```
Expected: `Ran 7 tests` and `OK`.

## Task 3: API (Django)
Endpoints:
- `GET /health`
- `POST /transfers`
- `GET /transfers/{id}`
- `PATCH /transfers/{id}/cancel`
- `GET /customers/{id}/transfers` (optional `?status=`)

Fee rule: 3% of the amount, minimum USD 2.00. Amount must be between USD 10 and 1,000.

Tables come from `schema.sql`, so Django migrations are not used.

### Endpoints to test
The server runs at `http://127.0.0.1:8000`. Open each address in the browser. For POST and PATCH, the page says "Method Not Allowed" at first. Scroll to the bottom, choose `application/json`, paste the body and click the **POST** or **PATCH** button.

#### 1. Health check
Address:
```
http://127.0.0.1:8000/health
```
Expected: `{"status": "ok"}`

#### 2. Create a transfer (valid)
Address:
```
http://127.0.0.1:8000/transfers
```
Body:
```
{"customerId": 1, "recipientId": 1, "amount": 100}
```
Expected: **201 Created**, fee 3.0, total 103.0, status PENDING. Note the `id` (11 on a fresh load of `schema.sql`).

#### 3. Create a transfer (invalid)
Same address. Body:
```
{"customerId": 1, "recipientId": 1, "amount": 5}
```
Expected: **400**, "amount must be between 10 and 1000"

Recipient that belongs to another customer:
```
{"customerId": 1, "recipientId": 3, "amount": 100}
```
Expected: **400**, "Recipient does not belong to this customer"

#### 4. Get one transfer
```
http://127.0.0.1:8000/transfers/1
```
Expected: **200**, the transfer.

```
http://127.0.0.1:8000/transfers/999
```
Expected: **404**, "Transfer not found"

#### 5. Cancel a transfer
Use the id of the transfer created in step 2 (11 here). Address:
```
http://127.0.0.1:8000/transfers/11/cancel
```
Body:
```
{}
```
Click **PATCH**. Expected: **200**, status CANCELLED. Click PATCH again. Expected: **409**, "Only PENDING transfers can be cancelled".

Cancelling a PAID transfer also gives 409:
```
http://127.0.0.1:8000/transfers/1/cancel
```

#### 6. List a customer's transfers
Newest first:
```
http://127.0.0.1:8000/customers/1/transfers
```
Filter by status:
```
http://127.0.0.1:8000/customers/1/transfers?status=PAID
```
Invalid status. Expected: **400**
```
http://127.0.0.1:8000/customers/1/transfers?status=abc
```
Customer that doesn't exist. Expected: **404**
```
http://127.0.0.1:8000/customers/99/transfers
```

To reset the sample data at any time, run `schema.sql` again.

### Run the automated tests
The API tests load `schema.sql` into a temporary test database.

Stop the server first (**Ctrl+C**). In the terminal, with the virtual environment active, set the database password and run all the tests:
```
$env:DB_PASSWORD='your-postgres-password'
python manage.py test
```
Type `yes` if it asks about deleting the test database. Expected: `Ran 9 tests` and `OK`.

Only the 2 API tests:
```
python manage.py test api
```
Only the 7 fee unit tests:
```
python -m unittest test_fees.py -v
```

## Task 4: Run it anywhere

### Start with Docker
1. Copy the example settings: `cp .env.example .env` (Windows: `copy .env.example .env`)
2. Open `.env` and set a database password. Never commit this file.
3. Start the API and the database with one command:
```
docker compose up --build
```
4. Open http://127.0.0.1:8000/health. It returns `{"status": "ok"}`.

`schema.sql` loads automatically the first time the database starts, so the tables and sample data are ready. To reload from scratch: `docker compose down -v`, then start again.

### Start without Docker
Load `schema.sql` into PostgreSQL, then:
```
venv\Scripts\activate
$env:DB_PASSWORD='your-postgres-password'
python manage.py runserver
```

### Run the tests
- With Docker:
```
docker compose exec api python manage.py test
```
- Without Docker: set the `DB_*` variables from `.env.example`, then `python manage.py test`

### Continuous integration
`.github/workflows/tests.yml` runs on every push. The `test` job runs all the tests, and the `docker` job builds the Docker setup, starts it and checks `/health` and the sample data. See the **Actions** tab on GitHub.

## What I would do next
- Add tests for the remaining endpoints
- Use gunicorn instead of the Django development server
- Add authentication and pagination
- Pin package versions in `requirements.txt`

## Not finished
- Only two API tests were written (invalid amount on POST, cancel a pending transfer).


### Web page (React)
A simple React page (in the `frontend` folder) that uses the API to create and view transfers. It needs Node.js. Vite forwards `/transfers` and `/customers` requests to Django, so no CORS setup is needed.

1. Start the Django server in one terminal (see Task 4: Start without Docker).
2. In a second terminal:
```
cd frontend
npm install
npm run dev
```
3. Open the address it prints (usually `http://localhost:5173/`).

- **Create a transfer:** enter a customer ID, recipient ID and amount, then click **Send**. A green message shows the fee and total. A red message shows the API's error.
- **View transfers:** enter a customer ID, optionally pick a status, then click **Show**. The transfers appear in a table, newest first.

Try: customer `1`, recipient `1`, amount `100` (works), then amount `5` (error).

## Where I focused and why
I focused on the web side. It is the area I am most comfortable with, so I built a React page that uses my API to create and view transfers, and I spent my time making it show clear results and errors. I got the other tasks working at a basic level: the schema and queries, the Django API with its tests, and the Docker setup with a CI workflow. With more time I would add tests for every endpoint, a button to cancel a transfer from the page, and run the React app in Docker too.