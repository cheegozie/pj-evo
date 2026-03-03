import express from "express";
import { body } from "express-validator";
import Product from "../models/Product.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

const normalizeSpecs = (specs) => {
  if (!specs) return {};
  if (typeof specs === "object") return specs;
  try {
    return JSON.parse(specs);
  } catch {
    return {};
  }
};

const applyRatings = (product) => {
  if (!product.reviews.length) {
    product.ratings.average = 0;
    product.ratings.count = 0;
    return;
  }
  const total = product.reviews.reduce((sum, review) => sum + review.rating, 0);
  product.ratings.average = Number((total / product.reviews.length).toFixed(1));
  product.ratings.count = product.reviews.length;
};

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const {
      category,
      search,
      sort = "newest",
      brand,
      condition,
      minPrice,
      maxPrice,
      page = 1,
      limit = 12,
    } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (brand) filter.brand = new RegExp(brand, "i");
    if (condition) filter.condition = condition;
    if (search) {
      const regex = new RegExp(search, "i");
      filter.$or = [{ name: regex }, { brand: regex }, { model: regex }];
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const sortMap = {
      newest: { createdAt: -1 },
      priceAsc: { price: 1 },
      priceDesc: { price: -1 },
      rating: { "ratings.average": -1 },
      popular: { sold: -1 },
    };

    const safePage = Math.max(Number(page), 1);
    const safeLimit = Math.min(Math.max(Number(limit), 1), 40);
    const skip = (safePage - 1) * safeLimit;

    const [items, total] = await Promise.all([
      Product.find(filter)
        .sort(sortMap[sort] || sortMap.newest)
        .skip(skip)
        .limit(safeLimit),
      Product.countDocuments(filter),
    ]);

    return res.json({
      items,
      total,
      page: safePage,
      pages: Math.ceil(total / safeLimit),
    });
  })
);

router.get(
  "/featured",
  asyncHandler(async (req, res) => {
    const items = await Product.find({ featured: true }).sort({ createdAt: -1 }).limit(4);
    return res.json({ items });
  })
);

router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
    })
      .limit(4)
      .sort({ createdAt: -1 });
    return res.json({ product, related });
  })
);

router.post(
  "/",
  protect,
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("category").notEmpty().withMessage("Category is required"),
    body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
    validate,
  ],
  asyncHandler(async (req, res) => {
    const payload = req.body;
    const product = await Product.create({
      ...payload,
      specs: normalizeSpecs(payload.specs),
      images: Array.isArray(payload.images) ? payload.images : [],
    });
    return res.status(201).json({ product });
  })
);

router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const payload = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    Object.assign(product, {
      ...payload,
      specs: normalizeSpecs(payload.specs),
    });
    if (payload.images) {
      product.images = Array.isArray(payload.images) ? payload.images : [];
    }

    await product.save();
    return res.json({ product });
  })
);

router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    await product.deleteOne();
    return res.json({ message: "Product deleted" });
  })
);

router.post(
  "/:id/reviews",
  [
    body("user").notEmpty().withMessage("Name is required"),
    body("rating").isInt({ min: 1, max: 5 }).withMessage("Rating must be between 1 and 5"),
    body("comment").optional().isString(),
    validate,
  ],
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.reviews.unshift({
      user: req.body.user,
      rating: Number(req.body.rating),
      comment: req.body.comment || "",
    });
    applyRatings(product);
    await product.save();

    return res.status(201).json({ message: "Review added", product });
  })
);

export default router;
