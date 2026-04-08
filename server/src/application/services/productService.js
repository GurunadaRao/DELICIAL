import { productRepository } from "../../infrastructure/repositories/index.js";

export const productService = {
  async getProducts(filters = {}) {
    const { category, search, featured, limit } = filters;
    const query = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (featured === "true") {
      query.isFeatured = true;
    }

    const parsedLimit = Number(limit);
    return productRepository.find(query, {
      sort: { createdAt: -1 },
      limit: Number.isFinite(parsedLimit) ? parsedLimit : undefined,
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
