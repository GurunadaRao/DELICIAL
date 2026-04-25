import { productRepository } from "../../infrastructure/repositories/index.js";

export const productService = {
  async getProducts(filters = {}) {
    const { category, search, featured, limit, includeUnavailable } = filters;
    const query = {};
    const normalizedCategory = String(category || "").trim();
    const normalizedSearch = String(search || "").trim();
    const shouldIncludeUnavailable =
      String(includeUnavailable || "false").toLowerCase() === "true";

    if (normalizedCategory) {
      query.category = normalizedCategory;
    }

    if (normalizedSearch) {
      query.name = { $regex: normalizedSearch, $options: "i" };
    }

    if (featured === "true") {
      query.isFeatured = true;
    }

    if (!shouldIncludeUnavailable) {
      query.isAvailable = true;
    }

    const parsedLimit = Number(limit);
    const safeLimit = Number.isFinite(parsedLimit)
      ? Math.min(Math.max(parsedLimit, 1), 100)
      : undefined;

    return productRepository.find(query, {
      sort: { createdAt: -1 },
      limit: safeLimit,
    });
  },

  async getProductDetails(id) {
    const product = await productRepository.findById(id);

    if (!product) {
      return null;
    }

    const relatedProducts = await productRepository.findRelated(
      product._id,
      product.category,
      3,
    );

    return {
      product,
      relatedProducts,
    };
  },
};
