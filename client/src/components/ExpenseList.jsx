export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) return <p>No expenses yet.</p>;

  return (
    <ul>
      {expenses.map((expense) => (
        <li key={expense._id}>
          <div>{expense.title}</div>
          <span className="category">{expense.category}</span>
          <span>₹{expense.amount}</span>
          <button onClick={() => onEdit(expense)}>Edit</button>
          <button onClick={() => onDelete(expense._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
