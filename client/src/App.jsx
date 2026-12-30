import { useEffect, useState } from 'react';
import ExpenseForm from './components/ExpenseForm.jsx';
import ExpenseList from './components/ExpenseList.jsx';

const URL = '/api/expenses';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [editing, setEditing] = useState(null); // the expense being edited
  const [error, setError] = useState('');

  // Sends a request to the server and returns the data
  async function request(url, method = 'GET', body) {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || 'Server is not reachable');
    return data;
  }

  async function loadExpenses() {
    try {
      setExpenses(await request(URL));
    } catch (err) {
      setError(err.message);
    }
  }

  // Load once when the page opens
  useEffect(() => {
    loadExpenses();
  }, []);

  async function saveExpense(expense) {
    try {
      if (editing) {
        await request(`${URL}/${editing._id}`, 'PUT', expense);
      } else {
        await request(URL, 'POST', expense);
      }
      setError('');
      setEditing(null);
      loadExpenses();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function deleteExpense(id) {
    try {
      await request(`${URL}/${id}`, 'DELETE');
      setError('');
      setEditing(null);
      loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  }

  let total = 0;
  for (const expense of expenses) total += expense.amount;

  return (
    <main>
      <h1>Expense Tracker</h1>
      <p className="total">Total: ₹{total}</p>
      {error && <p className="error">{error}</p>}

      {/* A new key gives a fresh form when we start or stop editing */}
      <ExpenseForm key={editing ? editing._id : 'new'} editing={editing} onSave={saveExpense} />
      <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={deleteExpense} />
    </main>
  );
}
