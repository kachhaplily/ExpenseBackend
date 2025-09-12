// models/MandatoryExpense.js
const mongoose = require("mongoose");

const MandatoryExpenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true }, // e.g., Rent
  amount: { type: Number, required: true },
  frequency: {
    type: String,
    enum: ["weekly", "monthly", "yearly"],
    default: "monthly",
  },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date }, // optional
  note: { type: String },
});

module.exports = mongoose.model("MandatoryExpense", MandatoryExpenseSchema);
