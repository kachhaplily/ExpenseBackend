import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import UserRoute from "./routes/userRoute.js";
import IncomeRoute from "./routes/IncomeRoute.js";
import expenseRoute from "./routes/ExpenseRoute.js";
dotenv.config();

const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Define routes
app.use("/api", UserRoute);

//income routes
app.use("/api", IncomeRoute);

//create expense route

app.use("/api", expenseRoute);

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});
