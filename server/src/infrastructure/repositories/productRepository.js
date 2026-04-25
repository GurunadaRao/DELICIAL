import Product from "../../../models/productModel.js";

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
    return Product.findById(id);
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
