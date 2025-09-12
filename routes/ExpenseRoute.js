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

routes.post("/expense", protect, createExpenseType);

//get all expense type
routes.get("/expense", protect, getExpenseType);

//update expense type

routes.put("/expense/:id", protect, updateExpensetype);

//delete expense

routes.delete("/expense/:id", protect, deleteExpenseType);

export default routes;
