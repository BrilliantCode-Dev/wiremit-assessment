DROP TABLE IF EXISTS transfers;
DROP TABLE IF EXISTS recipients;
DROP TABLE IF EXISTS customers;

CREATE TABLE customers (
    id    SERIAL PRIMARY KEY,
    name  VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE recipients (
    id          SERIAL PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES customers(id),
    name        VARCHAR(100) NOT NULL
);

CREATE TABLE transfers (
    id           SERIAL PRIMARY KEY,
    customer_id  INTEGER NOT NULL REFERENCES customers(id),
    recipient_id INTEGER NOT NULL REFERENCES recipients(id),
    amount       NUMERIC(10,2) NOT NULL CHECK (amount BETWEEN 10 AND 1000),
    fee          NUMERIC(10,2) NOT NULL,
    total        NUMERIC(10,2) NOT NULL,
    status       VARCHAR(10) NOT NULL
                 CHECK (status IN ('PENDING', 'PAID', 'FAILED', 'CANCELLED')),
    created_at   TIMESTAMP NOT NULL DEFAULT NOW(),
    CHECK (total = amount + fee)
);

INSERT INTO customers (name, email) VALUES
('Tariro Sando', 'tariro@gmail.com'),
('Mable Ncube', 'mable@gmail.com'),
('Lilly Taurai', 'lilly@gmail.com');

INSERT INTO recipients (customer_id, name) VALUES
(1, 'Conny Moyo'),
(1, 'Seth Moris'),
(2, 'Grace Bima'),
(3, 'Sarah Chuma');

INSERT INTO transfers (customer_id, recipient_id, amount, fee, total, status, created_at) VALUES
(1, 1, 100.00,  3.00,  103.00, 'PAID',      NOW() - INTERVAL '2 days'),
(1, 2,  50.00,  2.00,   52.00, 'PENDING',   NOW() - INTERVAL '3 hours'),
(1, 1, 200.00,  6.00,  206.00, 'PAID',      NOW() - INTERVAL '40 days'),
(1, 2, 300.00,  9.00,  309.00, 'PAID',      NOW() - INTERVAL '4 days'),
(1, 1,  20.00,  2.00,   22.00, 'CANCELLED', NOW() - INTERVAL '6 days'),
(2, 3, 500.00, 15.00,  515.00, 'PENDING',   NOW() - INTERVAL '2 hours'),
(2, 3,  20.00,  2.00,   22.00, 'PENDING',   NOW() - INTERVAL '20 minutes'),
(2, 3, 1000.00, 30.00, 1030.00,'FAILED',    NOW() - INTERVAL '5 days'),
(2, 3,  75.00,  2.25,   77.25, 'PAID',      NOW() - INTERVAL '1 day'),
(2, 3,  10.00,  2.00,   12.00, 'PAID',      NOW() - INTERVAL '35 days');