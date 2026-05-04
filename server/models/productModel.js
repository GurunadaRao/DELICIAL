import mongoose from "mongoose";

const slugifyProductName = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const optionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const reviewSchema = new mongoose.Schema(
  {
    user: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    date: { type: String, default: "" },
    comment: { type: String, default: "" },
    userImage: { type: String, default: "" },
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    slug: { type: String, required: true, trim: true, unique: true },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, min: 0, default: null },
    description: { type: String, required: true, trim: true },
    longDescription: { type: String, default: "" },
    image: { type: String, required: true },
    images: [{ type: String }],
    category: { type: String, required: true, trim: true },
    isVeg: { type: Boolean, default: false },
    isSpicy: { type: Boolean, default: false },
    isChill: { type: Boolean, default: false },
    isSweet: { type: Boolean, default: false },
    preparationTime: { type: String, default: "" },
    servingSize: { type: String, default: "" },
    calories: { type: String, default: "" },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    reviewCount: { type: Number, min: 0, default: 0 },
    spiceLevel: { type: String, default: "" },
    allergens: [{ type: String }],
    ingredients: [{ type: String }],
    customization: {
      spiceLevels: [{ type: String }],
      sides: [optionSchema],
      extras: [optionSchema],
    },
    reviews: [reviewSchema],
    isFeatured: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true },
);

productSchema.index({ category: 1 });
productSchema.index({ isFeatured: 1 });
productSchema.index({ isAvailable: 1, category: 1 });
productSchema.index({ slug: 1 }, { unique: true });

productSchema.pre("validate", function (next) {
  if (!this.slug && this.name) {
    this.slug = slugifyProductName(this.name);
  }

  next();
});

export default mongoose.model("Product", productSchema);
