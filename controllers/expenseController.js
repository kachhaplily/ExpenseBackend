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

/**
 * method to update an expense
 * @param {*} req
 * @param {*} res
 */

export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, description, amount, note, icon } = req.body;
    const updatedExpense = await Expense.findByIdAndUpdate(
      id,
      { type, description, amount, note, icon },
      { new: true, runValidators: true } // return updated doc & validate schema
    );
    if (!updatedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.status(200).json({
      message: "Expense updated successfully",
      expense: updatedExpense,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/**
 * method to get all the expense by date range
 * @param {*} req
 * @param {*} res
 */
export const getExpensesByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;

    let filter = { user: req.user.id };

    if (startDate && endDate) {
      filter.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const expenses = await Expense.find(filter);
    res
      .status(200)
      .json({ message: "Expenses fetched successfully", expenses });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/**
 * method to delete an expense
 * @param {*} req
 * @param {*} res
 */
export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedExpense = await Expense.findByIdAndDelete(id);
    if (!deletedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/**
 * delete all expenses of selected date range
 * @param {*} req
 * @param {*} res
 */
export const deleteExpensesByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;

    const filter = { user: req.user.id };

    if (startDate && endDate) {
      filter.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }
    const result = await Expense.deleteMany(filter);
    res.status(200).json({
      message: `${result.deletedCount} expenses deleted successfully`,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
