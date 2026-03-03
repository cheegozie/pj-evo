import express from "express";
import { body } from "express-validator";
import ContactMessage from "../models/ContactMessage.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendEmail } from "../utils/sendEmail.js";

const router = express.Router();

router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("subject").notEmpty().withMessage("Subject is required"),
    body("message").notEmpty().withMessage("Message is required"),
    validate,
  ],
  asyncHandler(async (req, res) => {
    const payload = req.body;
    const message = await ContactMessage.create(payload);

    await sendEmail({
      to: process.env.EMAIL_USER || payload.email,
      subject: `New Contact Message: ${payload.subject}`,
      text: `From: ${payload.name} (${payload.email}, ${payload.phone || "N/A"})\n\n${payload.message}`,
    });

    return res.status(201).json({ message: "Message sent", data: message });
  })
);

router.get(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    const unread = messages.filter((msg) => !msg.read).length;
    return res.json({ items: messages, unread });
  })
);

router.patch(
  "/:id/read",
  protect,
  asyncHandler(async (req, res) => {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }
    message.read = req.body.read ?? true;
    await message.save();
    return res.json({ data: message });
  })
);

export default router;
