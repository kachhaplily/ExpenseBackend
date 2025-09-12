import mongoose from "mongoose";

const expenseTypeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ExpenseType",
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },

  note: {
    type: String,
  },
  icon: {
    type: String,
  },
});

const Expense = mongoose.model("Expense", expenseTypeSchema);
export default Expense;
