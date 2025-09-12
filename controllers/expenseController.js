import Expense from "../models/Expense.js";
import ExpenseType from "../models/ExpenseType.js";

/**
 * method to add a new expense
 * @param {*} req
 * @param {*} res
 */
export const addExpense = async (req, res) => {
  try {
    const { type, description, amount, date, note, icon } = req.body;
    //find type in expense type available in db or not
    const expenseType = await ExpenseType.findById(type);
    if (!expenseType) {
      return res.status(400).json({ message: "Invalid expense type" });
    }

    const newExpense = new Expense({
      user: req.user.id,
      type: type,
      description: description,
      amount: amount,
      date: date,
      note: note,
      icon: icon,
    });
    await newExpense.save();
    res
      .status(201)
      .json({ message: "Expense added successfully", expense: newExpense });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
