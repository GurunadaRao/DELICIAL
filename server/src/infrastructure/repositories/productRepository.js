import Product from "../../../models/productModel.js";
import mongoose from "mongoose";

export const productRepository = {
  find(query, options = {}) {
    const { sort = { createdAt: -1 }, limit } = options;
    const productsQuery = Product.find(query).sort(sort);

    if (Number.isFinite(limit) && limit > 0) {
      productsQuery.limit(limit);
    }

    return productsQuery;
  },

  findById(id) {
    const normalizedId = String(id || "").trim();

    if (!normalizedId) {
      return null;
    }

    const query = { slug: normalizedId };

    if (mongoose.Types.ObjectId.isValid(normalizedId)) {
      query.$or = [{ slug: normalizedId }, { _id: normalizedId }];
      delete query.slug;
    }

    return Product.findOne(query);
  },

  findRelated(productId, category, limit = 3) {
    return Product.find({
      _id: { $ne: productId },
      category,
      isAvailable: true,
    })
      .limit(limit)
      .sort({ rating: -1, createdAt: -1 });
  },
};
