import { createIncome, updateIncome } from "../controllers/inconeController.js";
import express from "express";
import { protect } from "../middleware/auth.js";

const routes = express.Router();

routes.post("/income", protect, createIncome);
routes.put("/income/:id", protect, updateIncome);

export default routes;
