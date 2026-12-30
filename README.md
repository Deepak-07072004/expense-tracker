# Expense Tracker

A small MERN app that helps you record daily spending and see where the money goes.

## Features
- Add, view, edit and delete expenses
- Running total of all expenses
- Validation in the browser and on the server, with readable error messages

## Technologies
MongoDB, Mongoose, Express 5, React 18, Vite, Node.js

## Architecture
React (client) → REST API (server → routes → model) → MongoDB

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/expenses | List expenses |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Setup
Needs Node.js 20.6 or newer and MongoDB (local or Atlas). Copy server/.env.example to server/.env and set MONGO_URI.

    cd server
    npm install
    cd ../client
    npm install

## Run
    cd server && npm start       # terminal 1
    cd client && npm run dev     # terminal 2, open http://localhost:5173

## Tests
With the server running, open another terminal:

    cd server && npm test

![Expense list](docs/screenshots/app.png)

![After deleting](docs/screenshots/after-delete.png)

## Known limitations
- No user accounts, so anyone with access sees the same data
- No pagination
- Single currency (INR)
- No automated frontend tests
- The server port is written directly in the code

## AI development experience (Code0)
_Fill in from your own Code0 sessions. Keep 3 to 5._

| # | Task | How Code0 helped | What I verified myself | Outcome |
|---|------|------------------|------------------------|---------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
