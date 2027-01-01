# Expense Tracker

A small MERN app that helps you record daily spending and see where the money goes.

## Features
- Add, view, edit and delete expenses
- Running total of all expenses
- Validation in the browser and on the server, with readable error messages


## Features
- Add, view, edit and delete expenses
- Category for each expense (Food, Travel, Other)
- Running total of all expenses
- Validation in the browser and on the server, with readable error messages

## User workflows
1. Add: enter a title and amount, choose a category, then click "Add expense".
2. View: see all expenses and the total.
3. Edit: click "Edit", change the values, then click "Save changes".
4. Delete: click "Delete".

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

## Screenshots
![Expense list](docs/screenshots/app.png)

![Edit](docs/screenshots/edit.png)

![After editing](docs/screenshots/after-delete.png)

## Known limitations
- No user accounts, so anyone with access sees the same data
- No pagination
- Single currency (INR)
- No automated frontend tests
- The server port is written directly in the code

## AI development experience (Code0)

<!-- I started from a basic project generated with Claude. I then used CodeZero to understand it, add a category field and extend the tests. I ran and checked everything myself, and fixed a bug in a test that CodeZero wrote. I used CodeZero with an OpenRouter free model because GitHub Copilot returned a 403 error. -->

| # | Task | How Code0 helped | What I verified myself | Outcome |
|---|------|------------------|------------------------|---------|
| 1 |Understand the add-expense flow | CodeZero (OpenRouter free model) read the files and summarised the flow | Its answer skipped saveExpense in App.jsx and router.post in routes/expenses.js, which I found in the code | I understand the path from the form to the database |
| 2 | Add a category field | CodeZero planned it and edited the model, form and list | I added, refreshed and edited an expense in the browser | The category is saved and kept after editing |
| 3 |Test and debug the category feature | CodeZero expanded test.js but could not finish verifying it | I ran npm test, found the test read one response twice, and fixed it | All tests passed |

