import express from "express";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import RepairRequest from "../models/RepairRequest.js";
import ContactMessage from "../models/ContactMessage.js";
import { protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

router.get(
  "/stats",
  protect,
  asyncHandler(async (req, res) => {
    const [productCount, orderCount, repairCount, messageCount, orderTotals, orderByStatus] =
      await Promise.all([
        Product.countDocuments(),
        Order.countDocuments(),
        RepairRequest.countDocuments(),
        ContactMessage.countDocuments({ read: false }),
        Order.aggregate([{ $group: { _id: null, totalRevenue: { $sum: "$total" } } }]),
        Order.aggregate([{ $group: { _id: "$orderStatus", value: { $sum: 1 } } }]),
      ]);

    const monthlyRevenueRaw = await Order.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          total: { $sum: "$total" },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    const monthlyRevenue = monthlyRevenueRaw.map((entry) => ({
      month: `${entry._id.month}/${entry._id.year}`,
      revenue: entry.total,
    }));

    return res.json({
      totalProducts: productCount,
      totalOrders: orderCount,
      totalRepairs: repairCount,
      unreadMessages: messageCount,
      totalRevenue: orderTotals[0]?.totalRevenue || 0,
      ordersByStatus: orderByStatus,
      monthlyRevenue,
    });
  })
);

router.get(
  "/recent",
  protect,
  asyncHandler(async (req, res) => {
    const [recentOrders, recentRepairs] = await Promise.all([
      Order.find().sort({ createdAt: -1 }).limit(5),
      RepairRequest.find().sort({ createdAt: -1 }).limit(5),
    ]);

    return res.json({ recentOrders, recentRepairs });
  })
);

export default router;
