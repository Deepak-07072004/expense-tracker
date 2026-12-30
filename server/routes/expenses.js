import express from 'express';
import Expense from '../models/Expense.js';

const router = express.Router();

// Read all expenses
router.get('/', async (req, res) => {
  try {
    res.json(await Expense.find());
  } catch (error) {
    res.status(500).json({ message: 'Could not load expenses' });
  }
});

// Add an expense
router.post('/', async (req, res) => {
  try {
    res.status(201).json(await Expense.create(req.body));
  } catch (error) {
    res.status(400).json({ message: 'Enter a title and an amount of at least 1' });
  }
});

// Update an expense
router.put('/:id', async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json(expense);
  } catch (error) {
    res.status(400).json({ message: 'Could not update the expense' });
  }
});

// Delete an expense
router.delete('/:id', async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Deleted' });
  } catch (error) {
    res.status(400).json({ message: 'Could not delete the expense' });
  }
});

export default router;
