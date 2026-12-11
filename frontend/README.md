# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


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
