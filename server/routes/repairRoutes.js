import express from "express";
import { body } from "express-validator";
import streamifier from "streamifier";
import RepairRequest from "../models/RepairRequest.js";
import { upload } from "../middleware/upload.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import cloudinary, { cloudinaryEnabled } from "../config/cloudinary.js";
import { sendEmail } from "../utils/sendEmail.js";

const router = express.Router();

const uploadToCloudinary = (buffer, folder = "pjevo/repairs") =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });

router.post(
  "/",
  upload.array("images", 4),
  [
    body("customerName").notEmpty().withMessage("Customer name is required"),
    body("customerEmail").isEmail().withMessage("Valid customer email is required"),
    body("customerPhone").notEmpty().withMessage("Customer phone is required"),
    body("deviceType").notEmpty().withMessage("Device type is required"),
    body("issueDescription").notEmpty().withMessage("Issue description is required"),
    validate,
  ],
  asyncHandler(async (req, res) => {
    const files = req.files || [];
    const images = [];

    if (files.length && cloudinaryEnabled()) {
      for (const file of files) {
        const uploaded = await uploadToCloudinary(file.buffer);
        images.push({ url: uploaded.secure_url, publicId: uploaded.public_id });
      }
    }

    const repair = await RepairRequest.create({
      customerName: req.body.customerName,
      customerEmail: req.body.customerEmail,
      customerPhone: req.body.customerPhone,
      deviceType: req.body.deviceType,
      deviceBrand: req.body.deviceBrand,
      deviceModel: req.body.deviceModel,
      issueDescription: req.body.issueDescription,
      images,
    });

    await sendEmail({
      to: req.body.customerEmail,
      subject: "Repair Request Received - PJ.Evo Technologies",
      text: `Your repair request has been received. Tracking code: ${repair.trackingCode}`,
      html: `<p>Your repair request has been received.</p><p><strong>Tracking code:</strong> ${repair.trackingCode}</p>`,
    });

    return res.status(201).json({
      message: "Repair request submitted",
      repair,
    });
  })
);

router.get(
  "/track/:code",
  asyncHandler(async (req, res) => {
    const repair = await RepairRequest.findOne({
      trackingCode: req.params.code.toUpperCase(),
    });
    if (!repair) {
      return res.status(404).json({ message: "Tracking code not found" });
    }
    return res.json({ repair });
  })
);

router.get(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const repairs = await RepairRequest.find(filter).sort({ createdAt: -1 });
    return res.json({ items: repairs });
  })
);

router.get(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const repair = await RepairRequest.findById(req.params.id);
    if (!repair) {
      return res.status(404).json({ message: "Repair request not found" });
    }
    return res.json({ repair });
  })
);

router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const repair = await RepairRequest.findById(req.params.id);
    if (!repair) {
      return res.status(404).json({ message: "Repair request not found" });
    }

    const fields = [
      "status",
      "estimatedCost",
      "finalCost",
      "technicianNotes",
      "deviceBrand",
      "deviceModel",
    ];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) repair[field] = req.body[field];
    });

    await repair.save();
    return res.json({ repair });
  })
);

export default router;
