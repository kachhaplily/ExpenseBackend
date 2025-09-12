import ExpenseType from "../models/ExpenseType.js";

/**
 * Create a new expense type
 * @param {*} req
 * @param {*} res
 */
export const createExpenseType = async (req, res) => {
  try {
    const { name, icon, description } = req.body;
    const expenseType = new ExpenseType({
      user: req.user.id,
      name: name,
      icon: icon,
      description: description,
    });
    await expenseType.save();
    res.status(201).json({ message: "Expense Type created", expenseType });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

/**\
 *
 */
export const updateExpensetype = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, icon, description } = req.body;

    const updatedExpenseType = await ExpenseType.findByIdAndUpdate(
      id,
      { name, icon, description },
      { new: true, runValidators: true } // return updated doc & validate schema
    );

    if (!updatedExpenseType) {
      return res.status(404).json({ message: "Expense type not found" });
    }

    res.status(200).json({
      message: "Expense type updated successfully",
      data: updatedExpenseType,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * method to get all the expense type
 * @param {*} req
 * @param {*} res
 */

export const getExpenseType = async (req, res) => {
  try {
    const expenseType = await ExpenseType.find();
    res.status(200).json(expenseType);
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

/**
 * method to delete expense type
 * @param {*} req
 * @param {*} res
 * @returns
 */
export const deleteExpenseType = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedExpenseType = await ExpenseType.findByIdAndDelete(id);

    if (!deletedExpenseType) {
      return res.status(404).json({ message: "Expense type not found" });
    }

    res.status(200).json({
      message: "Expense type deleted successfully",
      data: deletedExpenseType,
    });
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};
