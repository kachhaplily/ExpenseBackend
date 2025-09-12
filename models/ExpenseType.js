import mongoose from "mongoose";

const expenseTypeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
  },
  description: {
    type: String,
  },
  createAt: {
    type: Date,
    default: Date.now,
  },
});

const ExpenseType = mongoose.model("ExpenseType", expenseTypeSchema);
export default ExpenseType;
