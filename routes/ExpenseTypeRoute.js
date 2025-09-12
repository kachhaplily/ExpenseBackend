import express from "express";
import {
  createExpenseType,
  updateExpensetype,
  deleteExpenseType,
  getExpenseType,
} from "../controllers/expenseTypeController.js";
import { protect } from "../middleware/auth.js";

const routes = express.Router();
// create expense type

routes.post("/expenseType", protect, createExpenseType);

//get all expense type
routes.get("/expenseType", protect, getExpenseType);

//update expense type

routes.put("/expenseType/:id", protect, updateExpensetype);

//delete expense

routes.delete("/expenseType/:id", protect, deleteExpenseType);

export default routes;
