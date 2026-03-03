import express from "express";
import { body } from "express-validator";
import Admin from "../models/Admin.js";
import { signToken } from "../utils/token.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 8 }).withMessage("Password is required"),
    validate,
  ],
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email }).select("+password");

    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const matched = await admin.matchPassword(password);
    if (!matched) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = signToken(admin);
    return res.json({
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  })
);

router.post(
  "/logout",
  asyncHandler(async (req, res) => {
    return res.json({ message: "Logged out" });
  })
);

router.get(
  "/me",
  protect,
  asyncHandler(async (req, res) => {
    return res.json({ admin: req.admin });
  })
);

export default router;
