import {
  addExpense,
  updateExpense,
  deleteExpensesByDateRange,
  getExpensesByDateRange,
} from "../controllers/expenseController.js";
import express from "express";
import { protect } from "../middleware/auth.js";

const routes = express.Router();
// create expense route
routes.post("/expense", protect, addExpense);

// get expenses by date range route
routes.get("/expense/date-range", protect, getExpensesByDateRange);

//update expense route
routes.put("/expense/:id", protect, updateExpense);

// delete expenses by date range route
routes.delete("/expense", protect, deleteExpensesByDateRange);

export default routes;
