import express from "express";
import { body } from "express-validator";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

router.post(
  "/",
  [
    body("customer.name").notEmpty().withMessage("Customer name is required"),
    body("customer.email").isEmail().withMessage("Valid customer email is required"),
    body("customer.phone").notEmpty().withMessage("Customer phone is required"),
    body("customer.address").notEmpty().withMessage("Customer address is required"),
    body("items").isArray({ min: 1 }).withMessage("At least one item is required"),
    body("paymentMethod")
      .isIn(["cash", "transfer", "pos"])
      .withMessage("Payment method is required"),
    validate,
  ],
  asyncHandler(async (req, res) => {
    const { customer, items, paymentMethod, notes = "", deliveryFee = 0 } = req.body;

    let subtotal = 0;
    const normalizedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(400).json({ message: `Product not found: ${item.productId}` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `${product.name} has insufficient stock` });
      }

      const price = Number(product.discountPrice || product.price);
      subtotal += price * Number(item.quantity);
      normalizedItems.push({
        product: product._id,
        quantity: Number(item.quantity),
        price,
        name: product.name,
      });

      product.stock -= Number(item.quantity);
      product.sold += Number(item.quantity);
      await product.save();
    }

    const total = subtotal + Number(deliveryFee);

    const order = await Order.create({
      customer,
      items: normalizedItems,
      subtotal,
      deliveryFee: Number(deliveryFee),
      total,
      paymentMethod,
      notes,
    });

    return res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  })
);

router.get(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { status } = req.query;
    const filter = status ? { orderStatus: status } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 }).populate("items.product");
    return res.json({ items: orders });
  })
);

router.get(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id).populate("items.product");
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    return res.json({ order });
  })
);

router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (req.body.orderStatus) order.orderStatus = req.body.orderStatus;
    if (req.body.paymentStatus) order.paymentStatus = req.body.paymentStatus;
    if (req.body.notes !== undefined) order.notes = req.body.notes;

    await order.save();
    return res.json({ order });
  })
);

export default router;
