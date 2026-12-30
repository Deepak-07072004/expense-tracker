import mongoose from 'mongoose';

// The shape of one expense in the database
const expenseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: 1 },
});

export default mongoose.model('Expense', expenseSchema);
