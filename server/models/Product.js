import mongoose from "mongoose";
import slugify from "slugify";

const categoryImageMap = {
  laptops: "/assets/products/hp-elitebook-840-g5.jpg",
  phones: "/assets/products/samsung-galaxy-a25-5g.jpg",
  speakers: "/assets/products/jbl-charge-5.jpg",
  solar: "/assets/products/300w-folding-solar-panel.jpg",
  networking: "/assets/products/tp-link-archer-c64.jpg",
  accessories: "/assets/products/samsung-1tb-nvme-ssd.jpg",
};
const legacyCategoryImages = new Set(Object.values(categoryImageMap));

const getImageBySlug = (slug) => {
  if (!slug) return "";
  const normalizedSlug = String(slug).replace(/-\d{3}$/, "");
  return `/assets/products/${normalizedSlug}.jpg`;
};

const fallbackImageForProduct = (category, slug) => ({
  url: getImageBySlug(slug) || categoryImageMap[category] || "/assets/products/hp-elitebook-840-g5.jpg",
  publicId: "",
});

const normalizeImages = (category, images, slug) => {
  const valid = Array.isArray(images) ? images.filter((image) => image?.url) : [];
  if (!valid.length) {
    return [fallbackImageForProduct(category, slug)];
  }

  const slugImage = getImageBySlug(slug);
  if (!slugImage) return valid;

  return valid.map((image, index) => {
    if (index === 0 && legacyCategoryImages.has(image.url)) {
      return { ...image, url: slugImage };
    }
    return image;
  });
};

const reviewSchema = new mongoose.Schema(
  {
    user: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true, default: "" },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, default: "" },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    description: { type: String, required: true, trim: true },
    longDescription: { type: String, default: "", trim: true },
    category: {
      type: String,
      enum: ["laptops", "phones", "speakers", "solar", "networking", "accessories"],
      required: true,
    },
    brand: { type: String, default: "", trim: true },
    model: { type: String, default: "", trim: true },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, default: null, min: 0 },
    images: { type: [imageSchema], default: [] },
    stock: { type: Number, default: 0, min: 0 },
    sold: { type: Number, default: 0, min: 0 },
    specs: { type: Map, of: String, default: {} },
    condition: {
      type: String,
      enum: ["new", "used"],
      default: "new",
    },
    featured: { type: Boolean, default: false },
    ratings: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    reviews: { type: [reviewSchema], default: [] },
  },
  { timestamps: true }
);

productSchema.pre("validate", function createSlug(next) {
  if (this.condition === "refurbished") {
    this.condition = "used";
  }

  if (this.isModified("name") || !this.slug) {
    const base = slugify(this.name, { lower: true, strict: true });
    const suffix = Math.floor(Math.random() * 900 + 100);
    this.slug = `${base}-${suffix}`;
  }

  this.images = normalizeImages(this.category, this.images, this.slug);
  next();
});

const normalizeCondition = (_, ret) => {
  if (ret?.condition === "refurbished") {
    ret.condition = "used";
  }
  ret.images = normalizeImages(ret?.category, ret?.images, ret?.slug);
  return ret;
};

productSchema.set("toJSON", { transform: normalizeCondition });
productSchema.set("toObject", { transform: normalizeCondition });

const Product = mongoose.model("Product", productSchema);
export default Product;
