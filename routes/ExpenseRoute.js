import { addExpense } from "../controllers/expenseController.js";
import express from "express";
import { protect } from "../middleware/auth.js";

const routes = express.Router();
// create expense route
routes.post("/expense", protect, addExpense);

export default routes;
