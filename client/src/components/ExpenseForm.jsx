import { useState } from 'react';

export default function ExpenseForm({ editing, onSave }) {
  const [title, setTitle] = useState(editing ? editing.title : '');
  const [amount, setAmount] = useState(editing ? editing.amount : '');

  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    const saved = await onSave({ title, amount: Number(amount) });
    if (saved && !editing) {
      setTitle('');
      setAmount('');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input placeholder="Amount" type="number" min="1" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} required />
      <button>{editing ? 'Save changes' : 'Add expense'}</button>
    </form>
  );
}
