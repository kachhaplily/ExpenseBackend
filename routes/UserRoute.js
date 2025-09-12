import {
  registerUser,
  loginUser,
  userDetails,
} from "../controllers/userAuthController.js";
import express from "express";

const routes = express.Router();

/**
 * @method POST
 * User registration Routes
 */
routes.post("/user/register", registerUser);

/**
 * @method POST
 * User login Routes
 */
routes.post("/user/login", loginUser);

/**
 * @method GET
 * Get user details
 */
routes.get("/user/userinfo", userDetails);

export default routes;
