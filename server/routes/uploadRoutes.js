import express from "express";
import streamifier from "streamifier";
import cloudinary, { cloudinaryEnabled } from "../config/cloudinary.js";
import { upload } from "../middleware/upload.js";
import { protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

const uploadToCloudinary = (buffer, folder = "pjevo/products") =>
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
  protect,
  upload.array("images", 10),
  asyncHandler(async (req, res) => {
    if (!cloudinaryEnabled()) {
      return res.status(400).json({
        message: "Cloudinary is not configured. Add CLOUDINARY_* variables in server/.env",
      });
    }

    const files = req.files || [];
    if (!files.length) {
      return res.status(400).json({ message: "No image files uploaded" });
    }

    const uploads = [];
    for (const file of files) {
      const image = await uploadToCloudinary(file.buffer);
      uploads.push({ url: image.secure_url, publicId: image.public_id });
    }

    return res.status(201).json({ images: uploads });
  })
);

router.delete(
  "/:publicId",
  protect,
  asyncHandler(async (req, res) => {
    if (!cloudinaryEnabled()) {
      return res.status(400).json({
        message: "Cloudinary is not configured. Add CLOUDINARY_* variables in server/.env",
      });
    }

    const publicId = decodeURIComponent(req.params.publicId);
    await cloudinary.uploader.destroy(publicId);
    return res.json({ message: "Image deleted", publicId });
  })
);

export default router;
