import mongoose from "mongoose";
import { generateTrackingCode } from "../utils/generateCode.js";

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, default: "" },
  },
  { _id: false }
);

const repairRequestSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    customerEmail: { type: String, required: true, trim: true, lowercase: true },
    customerPhone: { type: String, required: true, trim: true },
    deviceType: {
      type: String,
      enum: ["laptop", "phone", "speaker", "other"],
      required: true,
    },
    deviceBrand: { type: String, default: "", trim: true },
    deviceModel: { type: String, default: "", trim: true },
    issueDescription: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["pending", "diagnosed", "in-repair", "completed", "cancelled"],
      default: "pending",
    },
    estimatedCost: { type: Number, default: 0, min: 0 },
    finalCost: { type: Number, default: 0, min: 0 },
    trackingCode: { type: String, unique: true, index: true },
    technicianNotes: { type: String, default: "", trim: true },
    images: { type: [imageSchema], default: [] },
  },
  { timestamps: true }
);

repairRequestSchema.pre("validate", function makeTrackingCode(next) {
  if (!this.trackingCode) {
    this.trackingCode = generateTrackingCode(8);
  }
  next();
});

const RepairRequest = mongoose.model("RepairRequest", repairRequestSchema);
export default RepairRequest;
