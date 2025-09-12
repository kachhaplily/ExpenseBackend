import Income from "../models/Income.js";

/**
 * createIncome - Creates a new income entry
 * @param {*} req - request object
 * @param {*} res - response object
 */
export const createIncome = async (req, res) => {
  try {
    const { source, amount, date, icon } = req.body;

    const income = new Income({
      user: req.user.id,
      amount: amount,
      date: date,
      source: source,
      icon: icon,
    });

    await income.save();
    res.status(201).json({ message: "Income created successfully", income });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/**
 * updateIncome - Updates an existing income entry
 * @param {*} req
 * @param {*} res
 * @returns
 */

export const updateIncome = async (req, res) => {
  try {
    const { id } = req.params;
    const { source, amount, date, icon } = req.body;

    const income = await Income.findById(id);
    if (!income) {
      return res.status(404).json({ message: "Income not found" });
    }
    if (income.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    } // Update fields
    income.source = source || income.source;
    income.amount = amount || income.amount;
    income.date = date || income.date;
    income.icon = icon || income.icon;
    await income.save();
    res.status(200).json({ message: "Income updated successfully", income });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
