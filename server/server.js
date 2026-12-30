import express from 'express';
import mongoose from 'mongoose';
import expenseRoutes from './routes/expenses.js';

const app = express();
app.use(express.json()); // lets us read JSON sent by React
app.use('/api/expenses', expenseRoutes);

try {
  await mongoose.connect(process.env.MONGO_URI);
  app.listen(5000, () => console.log('Server running on port 5000'));
} catch (error) {
  console.log('MongoDB connection failed:', error.message);
}
