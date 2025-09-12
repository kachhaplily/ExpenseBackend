import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
dotenv.config();
/**
 * registerUser - Registers a new user
 * @param {*} req -username, email, password
 * @param {*} res - response object
 * @returns
 */

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    //check if user exists
    debugger;
    const existuser = await User.findOne({ email });
    if (existuser) {
      return res.status(400).json({ message: "User already exists" });
    } else {
      //hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      //create user
      const user = new User({
        name: name,
        email: email,
        password: hashedPassword,
      });
      await user.save();
      res.status(201).json({ message: "User registered successfully" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

/**
 * loginUser - Logs in a user
 * @param {*} req - email, password
 * @param {*} res
 * @returns
 */
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // check if user exists
    const user = await User.findOne({ email }); // ✅ cleaner
    if (!user) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // create and assign a token
    const token = jwt.sign(
      { id: user._id }, // payload contains userId
      process.env.Token_Secret, // secret
      { expiresIn: "1h" } // token validity
    );

    res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

/***
 * userDetails - Get user details
 * @param {*} req - user id from token
 * @param {*} res
 * @returns user details
 */

export const userDetails = async (req, res) => {
  const userId = req.user.id;
  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

/**
 * forgotPassword - Initiates the password reset process
 * @param {*} req - email of the user
 * @param {*} res
 * @returns
 */
export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    // Generate a reset token
    const token = jwt.sign({ id: user._id }, process.env.Token_Secret, {
      expiresIn: "1h",
    });
    // Send the token to the user's email
    // (Email sending logic goes here)
    res.status(200).json({ message: "Password reset email sent" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
